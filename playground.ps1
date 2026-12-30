[CmdletBinding()]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [ValidateSet("start", "stop")]
    [string]$Action
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = "Stop"

$script:ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$script:RuntimeDirectory = Join-Path $env:LOCALAPPDATA "PlaygroundLifecycle"
$script:StatePath = Join-Path $script:RuntimeDirectory "state.json"
$script:LockPath = Join-Path $script:RuntimeDirectory "lifecycle.lock"
$script:LogPath = Join-Path $script:RuntimeDirectory "manager.log"
$script:State = $null
$script:LockStream = $null
$script:NpmPath = $null

$script:DatabaseWaitSeconds = 90
$script:ApplicationWaitSeconds = 60

function Write-Log {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Message,

        [ValidateSet("INFO", "WARN", "ERROR")]
        [string]$Level = "INFO"
    )

    $line = "{0} [{1}] {2}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Level, $Message
    Write-Host $line
    Add-Content -LiteralPath $script:LogPath -Value $line -Encoding UTF8
}

function Enter-LifecycleLock {
    try {
        $script:LockStream = [System.IO.File]::Open(
            $script:LockPath,
            [System.IO.FileMode]::OpenOrCreate,
            [System.IO.FileAccess]::ReadWrite,
            [System.IO.FileShare]::None
        )
    }
    catch {
        throw "Another Playground lifecycle command is already running."
    }
}

function Exit-LifecycleLock {
    if ($script:LockStream) {
        $script:LockStream.Dispose()
        $script:LockStream = $null
    }
}

function New-EmptyState {
    return @{
        Version = 1
        RunId = [guid]::NewGuid().ToString()
        PostgresStartedByManager = $false
        PostgresContainerId = $null
        Backend = $null
        Frontend = $null
    }
}

function Read-State {
    $state = New-EmptyState

    if (-not (Test-Path -LiteralPath $script:StatePath)) {
        return $state
    }

    $savedState = Get-Content -LiteralPath $script:StatePath -Raw | ConvertFrom-Json
    if ($savedState.Version -ne 1) {
        throw "The lifecycle state file has an unsupported version. Inspect or remove it before continuing."
    }

    $state.RunId = [string]$savedState.RunId
    $state.PostgresStartedByManager = [bool]$savedState.PostgresStartedByManager
    $state.PostgresContainerId = $savedState.PostgresContainerId
    $state.Backend = $savedState.Backend
    $state.Frontend = $savedState.Frontend
    return $state
}

function Write-State {
    $temporaryPath = "$($script:StatePath).tmp"
    $json = $script:State | ConvertTo-Json -Depth 10
    Set-Content -LiteralPath $temporaryPath -Value $json -Encoding UTF8
    Move-Item -LiteralPath $temporaryPath -Destination $script:StatePath -Force
}

function Remove-State {
    if (Test-Path -LiteralPath $script:StatePath) {
        Remove-Item -LiteralPath $script:StatePath -Force
    }
}

function Get-ProcessSnapshot {
    return @(Get-CimInstance -ClassName Win32_Process)
}

function Get-ProcessRecord {
    param(
        [Parameter(Mandatory = $true)]
        [int]$ProcessId,

        [Parameter(Mandatory = $true)]
        [object[]]$Snapshot
    )

    $process = $Snapshot |
        Where-Object { [int]$_.ProcessId -eq $ProcessId } |
        Select-Object -First 1

    if (-not $process) {
        return $null
    }

    return @{
        ProcessId = [int]$process.ProcessId
        ParentProcessId = [int]$process.ParentProcessId
        Name = [string]$process.Name
        ExecutablePath = [string]$process.ExecutablePath
        CommandLine = [string]$process.CommandLine
        CreationDate = [string]$process.CreationDate
    }
}

function Test-ProcessRecord {
    param([object]$Record)

    if (-not $Record -or -not $Record.ProcessId) {
        return $false
    }

    $currentProcess = Get-CimInstance -ClassName Win32_Process `
        -Filter "ProcessId = $([int]$Record.ProcessId)" `
        -ErrorAction SilentlyContinue

    if (-not $currentProcess) {
        return $false
    }

    return (
        [int]$currentProcess.ProcessId -eq [int]$Record.ProcessId -and
        [string]$currentProcess.CreationDate -eq [string]$Record.CreationDate -and
        [string]$currentProcess.Name -ieq [string]$Record.Name -and
        [string]$currentProcess.ExecutablePath -ieq [string]$Record.ExecutablePath -and
        [string]$currentProcess.CommandLine -ceq [string]$Record.CommandLine
    )
}

function Get-DescendantProcesses {
    param(
        [Parameter(Mandatory = $true)]
        [int]$RootProcessId,

        [Parameter(Mandatory = $true)]
        [object[]]$Snapshot
    )

    $knownProcessIds = @{}
    $knownProcessIds[[string]$RootProcessId] = $true
    $foundMore = $true

    while ($foundMore) {
        $foundMore = $false

        foreach ($process in $Snapshot) {
            $processId = [string][int]$process.ProcessId
            $parentId = [string][int]$process.ParentProcessId

            if ($knownProcessIds.ContainsKey($parentId) -and
                -not $knownProcessIds.ContainsKey($processId)) {
                $knownProcessIds[$processId] = $true
                $foundMore = $true
            }
        }
    }

    return @(
        $Snapshot | Where-Object {
            [int]$_.ProcessId -ne $RootProcessId -and
            $knownProcessIds.ContainsKey([string][int]$_.ProcessId)
        }
    )
}

function Initialize-ConsoleApi {
    if ("PlaygroundConsoleApi" -as [type]) {
        return
    }

    Add-Type -TypeDefinition @'
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Text;

public static class PlaygroundConsoleApi
{
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private struct STARTUPINFO
    {
        public int cb;
        public string lpReserved;
        public string lpDesktop;
        public string lpTitle;
        public int dwX;
        public int dwY;
        public int dwXSize;
        public int dwYSize;
        public int dwXCountChars;
        public int dwYCountChars;
        public int dwFillAttribute;
        public int dwFlags;
        public short wShowWindow;
        public short cbReserved2;
        public IntPtr lpReserved2;
        public IntPtr hStdInput;
        public IntPtr hStdOutput;
        public IntPtr hStdError;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct PROCESS_INFORMATION
    {
        public IntPtr hProcess;
        public IntPtr hThread;
        public uint dwProcessId;
        public uint dwThreadId;
    }

    [DllImport("kernel32.dll", EntryPoint = "CreateProcessW", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool CreateProcess(
        string applicationName,
        StringBuilder commandLine,
        IntPtr processAttributes,
        IntPtr threadAttributes,
        bool inheritHandles,
        uint creationFlags,
        IntPtr environment,
        string currentDirectory,
        ref STARTUPINFO startupInfo,
        out PROCESS_INFORMATION processInformation
    );

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool CloseHandle(IntPtr handle);

    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool FreeConsole();

    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool AttachConsole(uint processId);

    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool GenerateConsoleCtrlEvent(uint eventType, uint processGroupId);

    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool SetConsoleCtrlHandler(IntPtr handler, bool add);

    public static uint StartHiddenConsoleProcess(
        string applicationName,
        string commandLine,
        string currentDirectory
    )
    {
        const uint CREATE_NEW_CONSOLE = 0x00000010;
        const int STARTF_USESHOWWINDOW = 0x00000001;
        const short SW_HIDE = 0;

        STARTUPINFO startupInfo = new STARTUPINFO();
        startupInfo.cb = Marshal.SizeOf(typeof(STARTUPINFO));
        startupInfo.dwFlags = STARTF_USESHOWWINDOW;
        startupInfo.wShowWindow = SW_HIDE;

        PROCESS_INFORMATION processInformation;
        StringBuilder mutableCommandLine = new StringBuilder(commandLine);

        bool started = CreateProcess(
            applicationName,
            mutableCommandLine,
            IntPtr.Zero,
            IntPtr.Zero,
            false,
            CREATE_NEW_CONSOLE,
            IntPtr.Zero,
            currentDirectory,
            ref startupInfo,
            out processInformation
        );

        if (!started)
        {
            throw new Win32Exception(Marshal.GetLastWin32Error());
        }

        CloseHandle(processInformation.hThread);
        CloseHandle(processInformation.hProcess);
        return processInformation.dwProcessId;
    }

    public static uint StartNoConsoleProcess(
        string applicationName,
        string commandLine,
        string currentDirectory
    )
    {
        const uint CREATE_NO_WINDOW = 0x08000000;
        const int STARTF_USESHOWWINDOW = 0x00000001;
        const short SW_HIDE = 0;

        STARTUPINFO startupInfo = new STARTUPINFO();
        startupInfo.cb = Marshal.SizeOf(typeof(STARTUPINFO));
        startupInfo.dwFlags = STARTF_USESHOWWINDOW;
        startupInfo.wShowWindow = SW_HIDE;

        PROCESS_INFORMATION processInformation;
        StringBuilder mutableCommandLine = new StringBuilder(commandLine);

        bool started = CreateProcess(
            applicationName,
            mutableCommandLine,
            IntPtr.Zero,
            IntPtr.Zero,
            false,
            CREATE_NO_WINDOW,
            IntPtr.Zero,
            currentDirectory,
            ref startupInfo,
            out processInformation
        );

        if (!started)
        {
            throw new Win32Exception(Marshal.GetLastWin32Error());
        }

        CloseHandle(processInformation.hThread);
        CloseHandle(processInformation.hProcess);
        return processInformation.dwProcessId;
    }
}
'@
}

function Send-ConsoleInterrupt {
    param(
        [Parameter(Mandatory = $true)]
        [int]$ProcessId
    )

    Initialize-ConsoleApi

    $resultPath = Join-Path $script:RuntimeDirectory ("signal-" + [guid]::NewGuid().ToString("N") + ".txt")
    $quotedResultPath = ConvertTo-PowerShellLiteral $resultPath

    $signalScript = @"
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class PlaygroundSignalSender
{
    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool AttachConsole(uint processId);
    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool GenerateConsoleCtrlEvent(uint eventType, uint processGroupId);
    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool SetConsoleCtrlHandler(IntPtr handler, bool add);
    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern bool FreeConsole();
}
'@
[void][PlaygroundSignalSender]::SetConsoleCtrlHandler([IntPtr]::Zero, `$true)
[void][PlaygroundSignalSender]::FreeConsole()
if (-not [PlaygroundSignalSender]::AttachConsole([uint32]$ProcessId)) {
    [System.IO.File]::WriteAllText($quotedResultPath, "AttachConsole failed: " + [Runtime.InteropServices.Marshal]::GetLastWin32Error())
    exit 1
}

try {
    if (-not [PlaygroundSignalSender]::GenerateConsoleCtrlEvent(0, 0)) {
        [System.IO.File]::WriteAllText($quotedResultPath, "GenerateConsoleCtrlEvent failed: " + [Runtime.InteropServices.Marshal]::GetLastWin32Error())
        exit 1
    }

    Start-Sleep -Milliseconds 150
    [System.IO.File]::WriteAllText($quotedResultPath, "OK")
}
finally {
    [void][PlaygroundSignalSender]::FreeConsole()
}
"@

    $powershellPath = (Get-Command powershell.exe -ErrorAction Stop).Source
    $encodedScript = [Convert]::ToBase64String(
        [Text.Encoding]::Unicode.GetBytes($signalScript)
    )
    $commandLine = '"' + $powershellPath + '" -NoProfile -ExecutionPolicy Bypass -EncodedCommand ' + $encodedScript

    [void][PlaygroundConsoleApi]::StartNoConsoleProcess(
        $powershellPath,
        $commandLine,
        $script:RuntimeDirectory
    )

    $deadline = (Get-Date).AddSeconds(10)
    while ((Get-Date) -lt $deadline -and -not (Test-Path -LiteralPath $resultPath)) {
        Start-Sleep -Milliseconds 100
    }

    if (-not (Test-Path -LiteralPath $resultPath)) {
        throw "The isolated Ctrl+C helper did not report a result."
    }

    $result = Get-Content -LiteralPath $resultPath -Raw
    Remove-Item -LiteralPath $resultPath -Force

    if ($result -ne "OK") {
        throw "The isolated Ctrl+C helper failed: $result"
    }
}

function Send-ManagedApplicationInterrupt {
    param(
        [Parameter(Mandatory = $true)]
        [object]$Application
    )

    $appProcess = $Application.App
    $rootProcess = $Application.Root

    if ($appProcess -and (Test-ProcessRecord $appProcess)) {
        Send-ConsoleInterrupt -ProcessId ([int]$appProcess.ProcessId)
    }
    elseif ($rootProcess -and (Test-ProcessRecord $rootProcess)) {
        Send-ConsoleInterrupt -ProcessId ([int]$rootProcess.ProcessId)
    }
}

function Stop-ExactProcessTree {
    param([object]$Record)

    if (-not (Test-ProcessRecord $Record)) {
        return
    }

    Write-Log "Graceful stop timed out; stopping only tracked process $($Record.ProcessId)." "WARN"
    & "$env:SystemRoot\System32\taskkill.exe" /PID ([int]$Record.ProcessId) /T /F | Out-Null

    if ($LASTEXITCODE -ne 0 -and (Test-ProcessRecord $Record)) {
        throw "Could not stop tracked process $($Record.ProcessId)."
    }
}

function Wait-ForProcessExit {
    param(
        [object]$Record,
        [int]$TimeoutSeconds
    )

    if (-not $Record) {
        return $true
    }

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

    while ((Get-Date) -lt $deadline) {
        if (-not (Test-ProcessRecord $Record)) {
            return $true
        }

        Start-Sleep -Milliseconds 300
    }

    return (-not (Test-ProcessRecord $Record))
}

function Stop-ManagedApplication {
    param(
        [object]$Application,
        [string]$Name,
        [int]$GraceSeconds
    )

    if (-not $Application) {
        Write-Log "$Name was not started by this manager; no process will be searched for or stopped."
        return
    }

    $appProcess = $Application.App
    $rootProcess = $Application.Root

    $appIsRunning = $appProcess -and (Test-ProcessRecord $appProcess)
    $rootIsRunning = $rootProcess -and (Test-ProcessRecord $rootProcess)

    if ($appIsRunning -or $rootIsRunning) {
        Write-Log "Sending Ctrl+C to the tracked $Name process."

        try {
            Send-ManagedApplicationInterrupt -Application $Application
        }
        catch {
            Write-Log "Could not send the graceful interrupt to ${Name}: $($_.Exception.Message)" "WARN"
        }

        if ($appIsRunning -and
            -not (Wait-ForProcessExit -Record $appProcess -TimeoutSeconds $GraceSeconds)) {
            Stop-ExactProcessTree -Record $appProcess
        }
    }
    else {
        Write-Log "$Name process is already stopped or its PID identity no longer matches."
    }

    if ($rootProcess -and (Test-ProcessRecord $rootProcess)) {
        if (-not (Wait-ForProcessExit -Record $rootProcess -TimeoutSeconds 5)) {
            Stop-ExactProcessTree -Record $rootProcess
        }
    }

    if (($appProcess -and (Test-ProcessRecord $appProcess)) -or
        ($rootProcess -and (Test-ProcessRecord $rootProcess))) {
        throw "$Name did not stop."
    }
}

function Test-ManagedApplicationAlive {
    param([object]$Application)

    if (-not $Application) {
        return $false
    }

    return (
        (Test-ProcessRecord $Application.App) -or
        (Test-ProcessRecord $Application.Root)
    )
}

function ConvertTo-PowerShellLiteral {
    param([string]$Value)
    return "'" + $Value.Replace("'", "''") + "'"
}

function Start-HiddenConsoleWorker {
    param(
        [Parameter(Mandatory = $true)]
        [string]$WorkingDirectory,

        [Parameter(Mandatory = $true)]
        [string]$NpmArguments,

        [Parameter(Mandatory = $true)]
        [string]$LogFile
    )

    Initialize-ConsoleApi

    $powershellPath = (Get-Command powershell.exe -ErrorAction Stop).Source
    $quotedDirectory = ConvertTo-PowerShellLiteral $WorkingDirectory
    $quotedNpm = ConvertTo-PowerShellLiteral $script:NpmPath
    $quotedLog = ConvertTo-PowerShellLiteral $LogFile

    $workerScript = @"
try {
    Set-Location -LiteralPath $quotedDirectory
    & $quotedNpm $NpmArguments *> $quotedLog
    exit `$LASTEXITCODE
}
catch {
    Add-Content -LiteralPath $quotedLog -Value (`"Worker failed: `$(`$_.Exception.Message)`") -Encoding UTF8
    exit 1
}
"@

    $encodedScript = [Convert]::ToBase64String(
        [Text.Encoding]::Unicode.GetBytes($workerScript)
    )
    $commandLine = '"' + $powershellPath + '" -NoProfile -ExecutionPolicy Bypass -EncodedCommand ' + $encodedScript

    return [int][PlaygroundConsoleApi]::StartHiddenConsoleProcess(
        $powershellPath,
        $commandLine,
        $WorkingDirectory
    )
}

function Get-ManagedNodeRecord {
    param(
        [Parameter(Mandatory = $true)]
        [int]$RootProcessId,

        [Parameter(Mandatory = $true)]
        [int]$Port,

        [Parameter(Mandatory = $true)]
        [int]$TimeoutSeconds
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

    while ((Get-Date) -lt $deadline) {
        $snapshot = Get-ProcessSnapshot
        $descendants = Get-DescendantProcesses -RootProcessId $RootProcessId -Snapshot $snapshot
        $listeners = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
        $listenerProcessIds = @{}

        foreach ($listener in $listeners) {
            $listenerProcessIds[[string][int]$listener.OwningProcess] = $true
        }

        $nodeProcess = $descendants |
            Where-Object {
                $_.Name -ieq "node.exe" -and
                $listenerProcessIds.ContainsKey([string][int]$_.ProcessId)
            } |
            Select-Object -First 1

        if ($nodeProcess) {
            return Get-ProcessRecord -ProcessId ([int]$nodeProcess.ProcessId) -Snapshot $snapshot
        }

        Start-Sleep -Milliseconds 300
    }

    throw "Could not identify a manager-started Node process listening on port $Port. Check the service log."
}

function Test-PortIsFree {
    param([int]$Port)

    $listeners = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
    if ($listeners.Count -gt 0) {
        throw "Port $Port is already in use by process $($listeners[0].OwningProcess). It will not be stopped."
    }
}

function Wait-ForPortOwner {
    param(
        [int]$Port,
        [int]$ProcessId,
        [int]$TimeoutSeconds
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

    while ((Get-Date) -lt $deadline) {
        $listeners = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
        if ($listeners | Where-Object { [int]$_.OwningProcess -eq $ProcessId }) {
            return
        }

        if (-not (Test-ProcessRecord (Get-ProcessRecord -ProcessId $ProcessId -Snapshot (Get-ProcessSnapshot)))) {
            throw "The application process exited before port $Port became ready. Check its log."
        }

        Start-Sleep -Milliseconds 300
    }

    throw "Timed out waiting for the manager-started application to listen on port $Port."
}

function Ensure-DockerEngineRunning {
    try {
        $output = & docker info --format '{{.ServerVersion}}' 2>$null
        $exitCode = $LASTEXITCODE
    }
    catch {
        throw "Docker Desktop is not running. Please start Docker Desktop manually and try again."
    }

    if ($exitCode -ne 0 -or -not $output) {
        throw "Docker Desktop is not running. Please start Docker Desktop manually and try again."
    }

    Write-Log "Docker Engine is ready (server version $($output | Select-Object -First 1))."
}

function Get-ContainerInfo {
    $containerId = (& docker inspect --format '{{.Id}}' coding-postgres 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or -not $containerId) {
        throw "The existing coding-postgres container was not found. No container will be created."
    }

    $containerStatus = (& docker inspect --format '{{.State.Status}}' $containerId 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or -not $containerStatus) {
        throw "Could not read the coding-postgres container state."
    }

    return @{
        Id = $containerId
        Status = $containerStatus
    }
}

function Wait-ForPostgres {
    param(
        [string]$ContainerId,
        [int]$TimeoutSeconds
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        & docker exec $ContainerId pg_isready -q 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Log "PostgreSQL inside coding-postgres is accepting connections."
            return
        }

        Start-Sleep -Seconds 2
    }

    throw "PostgreSQL did not become ready within $TimeoutSeconds seconds."
}

function Start-PostgresContainer {
    $container = Get-ContainerInfo
    $script:State.PostgresContainerId = $container.Id
    Write-State

    if ($container.Status -ne "running") {
        if ($container.Status -eq "paused" -or $container.Status -eq "dead") {
            throw "coding-postgres is in state '$($container.Status)'. It was not changed."
        }

        Write-Log "Starting the existing coding-postgres container."
        $script:State.PostgresStartedByManager = $true
        Write-State

        & docker start $container.Id | Out-Null
        if ($LASTEXITCODE -ne 0) {
            throw "Could not start the existing coding-postgres container."
        }
    }
    else {
        Write-Log "coding-postgres is already running."
    }

    Wait-ForPostgres -ContainerId $container.Id -TimeoutSeconds $script:DatabaseWaitSeconds
}

function Ensure-MongoDbService {
    $service = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    if (-not $service) {
        throw "The MongoDB Windows service named 'MongoDB' was not found."
    }

    if ($service.Status -ne "Running") {
        Write-Log "Starting the MongoDB Windows service."
        Start-Service -Name "MongoDB"

        $deadline = (Get-Date).AddSeconds(30)
        do {
            Start-Sleep -Milliseconds 500
            $service = Get-Service -Name "MongoDB"
        } while ($service.Status -ne "Running" -and (Get-Date) -lt $deadline)
    }

    if ($service.Status -ne "Running") {
        throw "MongoDB service did not reach the Running state. The lifecycle manager will not stop it."
    }

    Write-Log "MongoDB service is running and will be left running on stop."
}

function Start-ManagedApplication {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Name,

        [Parameter(Mandatory = $true)]
        [string]$WorkingDirectory,

        [Parameter(Mandatory = $true)]
        [string]$NpmArguments,

        [Parameter(Mandatory = $true)]
        [int]$Port,

        [Parameter(Mandatory = $true)]
        [string]$LogFile
    )

    Test-PortIsFree -Port $Port
    Write-Log "Starting $Name with npm $NpmArguments."

    $rootProcessId = Start-HiddenConsoleWorker `
        -WorkingDirectory $WorkingDirectory `
        -NpmArguments $NpmArguments `
        -LogFile $LogFile

    $snapshot = Get-ProcessSnapshot
    $rootRecord = Get-ProcessRecord -ProcessId $rootProcessId -Snapshot $snapshot
    if (-not $rootRecord) {
        throw "Could not identify the $Name worker process."
    }

    $application = @{
        Root = $rootRecord
        App = $null
    }
    $script:State[$Name] = $application
    Write-State

    $application.App = Get-ManagedNodeRecord `
        -RootProcessId $rootProcessId `
        -Port $Port `
        -TimeoutSeconds 30

    $script:State[$Name] = $application
    Write-State

    Wait-ForPortOwner -Port $Port -ProcessId ([int]$application.App.ProcessId) -TimeoutSeconds $script:ApplicationWaitSeconds
    Write-Log "$Name is listening on port $Port."
}

function Get-LocalLanAddress {
    $upInterfaceIndexes = @(
        Get-NetAdapter -ErrorAction SilentlyContinue |
            Where-Object { $_.Status -eq "Up" } |
            Select-Object -ExpandProperty ifIndex
    )

    $defaultRoute = Get-NetRoute `
        -AddressFamily IPv4 `
        -DestinationPrefix "0.0.0.0/0" `
        -ErrorAction SilentlyContinue |
        Sort-Object RouteMetric |
        Select-Object -First 1

    $address = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object {
            $_.IPAddress -notlike "127.*" -and
            $_.AddressState -eq "Preferred" -and
            $upInterfaceIndexes -contains [int]$_.InterfaceIndex -and
            (-not $defaultRoute -or [int]$_.InterfaceIndex -eq [int]$defaultRoute.InterfaceIndex)
        } |
        Select-Object -First 1

    if ($address) {
        return [string]$address.IPAddress
    }

    return $null
}

function Stop-PostgresByState {
    if (-not $script:State.PostgresStartedByManager -or
        -not $script:State.PostgresContainerId) {
        return
    }

    Stop-PostgresContainerById -ContainerId $script:State.PostgresContainerId -Context "startup rollback"
    $script:State.PostgresStartedByManager = $false
    $script:State.PostgresContainerId = $null
    Write-State
}

function Stop-PostgresContainerById {
    param(
        [Parameter(Mandatory = $true)]
        [string]$ContainerId,

        [Parameter(Mandatory = $true)]
        [string]$Context
    )

    $container = Get-ContainerInfo
    if ($container.Id -ne $ContainerId) {
        throw "coding-postgres no longer matches the recorded container ID; it was not stopped during $Context."
    }

    if ($container.Status -notin @("created", "exited")) {
        Write-Log "Stopping the coding-postgres container (data and volumes are preserved)."
        & docker stop $container.Id 2>$null | Out-Null
        if ($LASTEXITCODE -ne 0) {
            throw "Could not stop coding-postgres during $Context."
        }
    }

    $verifiedContainer = Get-ContainerInfo
    if ($verifiedContainer.Id -ne $ContainerId) {
        throw "coding-postgres no longer matches the recorded container ID after the stop request."
    }

    if ($verifiedContainer.Status -notin @("created", "exited")) {
        throw "coding-postgres did not reach a stopped state during $Context (status: $($verifiedContainer.Status))."
    }

    Write-Log "coding-postgres is stopped."
}

function Stop-PostgresContainer {
    $container = Get-ContainerInfo
    $containerId = $script:State.PostgresContainerId
    if (-not $containerId) {
        $containerId = $container.Id
    }

    Stop-PostgresContainerById -ContainerId $containerId -Context "shutdown"
    $script:State.PostgresStartedByManager = $false
    $script:State.PostgresContainerId = $null
    Write-State
}

function Invoke-StartupRollback {
    $rollbackErrors = @()

    foreach ($applicationName in @("Frontend", "Backend")) {
        $application = $script:State[$applicationName]
        if ($application) {
            try {
                Stop-ManagedApplication -Application $application -Name $applicationName -GraceSeconds 30
            }
            catch {
                $rollbackErrors += "$applicationName`: $($_.Exception.Message)"
            }
        }
    }

    if ($script:State.PostgresStartedByManager) {
        try {
            Stop-PostgresByState
        }
        catch {
            $rollbackErrors += "PostgreSQL container: $($_.Exception.Message)"
        }
    }

    if ($rollbackErrors.Count -eq 0) {
        Remove-State
        Write-Log "Startup rollback completed. MongoDB was left running."
    }
    else {
        Write-Log "Startup rollback was incomplete: $($rollbackErrors -join '; '). State was kept for a later stop attempt." "ERROR"
    }
}

function Start-Playground {
    $script:State = Read-State

    $backendAlive = Test-ManagedApplicationAlive $script:State.Backend
    $frontendAlive = Test-ManagedApplicationAlive $script:State.Frontend
    $backendReady = $script:State.Backend -and (Test-ProcessRecord $script:State.Backend.App)
    $frontendReady = $script:State.Frontend -and (Test-ProcessRecord $script:State.Frontend.App)

    if ($backendReady -and $frontendReady) {
        Write-Log "Playground is already running under this manager."
        return
    }

    if ($backendAlive -or $frontendAlive) {
        throw "A previously managed application is still running partially. Run playground.bat stop before starting again."
    }

    if ($script:State.Backend -or $script:State.Frontend) {
        Write-Log "Removing stale application PID records; no unverified process will be stopped." "WARN"
        $script:State.Backend = $null
        $script:State.Frontend = $null
    }

    # Startup rollback must only undo services started by this invocation.
    $script:State.RunId = [guid]::NewGuid().ToString()
    $script:State.PostgresStartedByManager = $false
    $script:State.PostgresContainerId = $null
    Write-State

    try {
        Ensure-DockerEngineRunning
        Start-PostgresContainer
        Ensure-MongoDbService

        $serverDirectory = Join-Path $script:ProjectRoot "server"
        $clientDirectory = Join-Path $script:ProjectRoot "client"
        $backendLog = Join-Path $script:RuntimeDirectory "backend.log"
        $frontendLog = Join-Path $script:RuntimeDirectory "frontend.log"

        Start-ManagedApplication `
            -Name "Backend" `
            -WorkingDirectory $serverDirectory `
            -NpmArguments "start" `
            -Port 3000 `
            -LogFile $backendLog

        Push-Location -LiteralPath $clientDirectory
        try {
            Write-Log "Building the frontend with npm run build."
            & $script:NpmPath run build
            if ($LASTEXITCODE -ne 0) {
                throw "Frontend build failed with exit code $LASTEXITCODE."
            }
        }
        finally {
            Pop-Location
        }

        Start-ManagedApplication `
            -Name "Frontend" `
            -WorkingDirectory $clientDirectory `
            -NpmArguments "run preview -- --host 0.0.0.0 --port 4173 --strictPort" `
            -Port 4173 `
            -LogFile $frontendLog

        $lanAddress = Get-LocalLanAddress
        Write-Log "Playground is ready."
        Write-Host "Frontend: http://localhost:4173"
        Write-Host "Backend:  http://localhost:3000"

        if ($lanAddress) {
            Write-Host "LAN frontend: http://${lanAddress}:4173"
            Write-Host "LAN backend:  http://${lanAddress}:3000"
        }
        else {
            Write-Log "Could not determine a LAN IPv4 address." "WARN"
        }
    }
    catch {
        Write-Log "Startup failed: $($_.Exception.Message)" "ERROR"
        Invoke-StartupRollback
        throw
    }
}

function Stop-Playground {
    $script:State = Read-State
    $stopErrors = @()

    foreach ($applicationName in @("Frontend", "Backend")) {
        try {
            Stop-ManagedApplication `
                -Application $script:State[$applicationName] `
                -Name $applicationName `
                -GraceSeconds $(if ($applicationName -eq "Backend") { 90 } else { 30 })
            $script:State[$applicationName] = $null
            Write-State
        }
        catch {
            $stopErrors += "$applicationName`: $($_.Exception.Message)"
            Write-Log "$applicationName stop reported an error: $($_.Exception.Message)" "ERROR"
        }
    }

    try {
        Stop-PostgresContainer
    }
    catch {
        $stopErrors += "PostgreSQL container: $($_.Exception.Message)"
        Write-Log "PostgreSQL container stop reported an error: $($_.Exception.Message)" "ERROR"
    }

    if ($stopErrors.Count -eq 0) {
        Remove-State
        Write-Log "Playground is stopped. MongoDB remains running."
    }
    else {
        Write-Log "Stop completed with errors: $($stopErrors -join '; '). State was kept for retry." "ERROR"
        throw "One or more Playground components did not stop cleanly."
    }
}

try {
    if (-not $env:LOCALAPPDATA) {
        throw "LOCALAPPDATA is not set for this Windows user."
    }

    New-Item -ItemType Directory -Path $script:RuntimeDirectory -Force | Out-Null
    Enter-LifecycleLock

    $nodeCommand = Get-Command node.exe -ErrorAction Stop
    $npmCommand = Get-Command npm.cmd -ErrorAction Stop
    $script:NpmPath = $npmCommand.Source

    if ($Action -eq "start") {
        Start-Playground
    }
    else {
        Stop-Playground
    }
}
catch {
    Write-Log $_.Exception.Message "ERROR"
    exit 1
}
finally {
    Exit-LifecycleLock
}
