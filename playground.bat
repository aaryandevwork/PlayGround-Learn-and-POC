@echo off
setlocal

if "%~1"=="" (
    echo Usage: playground.bat start^|stop
    exit /b 2
)

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0playground.ps1" -Action "%~1"
exit /b %ERRORLEVEL%
