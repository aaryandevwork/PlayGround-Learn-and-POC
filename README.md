# PlayGround - Learn & POC

PlayGround ek full-stack coding practice platform hai jahan students Python aur SQL problems solve kar sakte hain, submissions track kar sakte hain, leaderboard dekh sakte hain aur admins questions, users aur submissions manage kar sakte hain.

Python code Docker mein isolated containers ke andar execute hota hai aur SQL submissions PostgreSQL ke temporary, restricted workspaces mein evaluate hoti hain.

## Highlights

- JWT based authentication with access/refresh token rotation
- Student dashboard, question library, submissions aur leaderboard
- Python editor with Monaco and isolated Docker execution
- SQL editor with temporary PostgreSQL evaluation schemas
- Admin dashboard for questions, users aur submissions
- Dark/light theme support
- MongoDB se application data aur PostgreSQL se coding workspaces
- Windows lifecycle scripts for backend, frontend, MongoDB aur PostgreSQL

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, Redux Toolkit, React Router, Tailwind CSS 4, Axios |
| Code Editor | Monaco Editor |
| Backend | Node.js, Express 5 |
| Authentication | JWT, bcrypt |
| Application Database | MongoDB, Mongoose |
| SQL Execution | PostgreSQL |
| Python Isolation | Docker |
| Testing | Vitest |

## Architecture

```text
Browser / Monaco Editor
        |
        | HTTP + Cookies
        v
React Frontend :5173 (dev) / :4173 (preview)
        |
        v
Express Backend :3000
        |
        +--> MongoDB :27017
        |
        +--> PostgreSQL Admin Pool :5432
        |
        +--> Docker
             +--> python:3.12 execution container
             +--> network disabled
             +--> read-only filesystem
             +--> resource limits
```

## Project Structure

```text
PlayGround-Learn-and-POC/
|-- client/
|   |-- public/
|   `-- src/
|       |-- app/             # Application shell and store
|       |-- features/        # Auth, dashboard, questions, editor, admin, etc.
|       |-- routes/          # Public, student and admin routes
|       |-- config/          # Axios configuration
|       `-- shared/          # Shared components and constants
|-- server/
|   |-- src/
|   |   |-- controllers/     # HTTP request handlers
|   |   |-- routes/          # Express routes
|   |   |-- services/        # Python, SQL and workspace services
|   |   |-- models/          # MongoDB models
|   |   |-- middlewares/     # Authentication middleware
|   |   |-- config/          # MongoDB, PostgreSQL and environment config
|   |   |-- scripts/         # Database migrations
|   |   `-- tests/           # Vitest test suites
|   `-- .env.example
|-- playground.ps1            # Windows app lifecycle manager
|-- playground.bat            # Convenient Windows start/stop wrapper
`-- README.md
```

## Prerequisites

Install these tools before starting the project:

- Node.js 20 LTS ya newer
- npm
- MongoDB Community Server
- Docker Desktop
- PostgreSQL with a container named `coding-postgres`
- Git

MongoDB ko Windows par `MongoDB` service name ke saath register hona chahiye because lifecycle scripts usi service ko use karti hain.

PostgreSQL container `coding-postgres` must already exist. Lifecycle manager container create nahi karta.

## Environment Setup

Server ke andar environment file copy karein:

```powershell
cd server
Copy-Item .env.example .env
```

`server/.env` ko apni local setup ke according fill karein:

```env
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://127.0.0.1:27017/playground

ACCESS_TOKEN_SECRET=replace-with-a-long-random-access-secret
REFRESH_TOKEN_SECRET=replace-with-a-long-random-refresh-secret

PG_ADMIN_USER=postgres
PG_ADMIN_PASSWORD=your-postgres-password
PG_HOST=127.0.0.1
PG_PORT=5432
PG_DATABASE=your-coding-database

WORKSPACE_ENCRYPTION_KEY=64_character_hexadecimal_key

PYTHON_EXECUTION_CONCURRENCY=5
PYTHON_EXECUTION_QUEUE_LIMIT=20
PYTHON_EXECUTION_QUEUE_TIMEOUT_MS=30000
CODE_RATE_LIMIT_MAX=60
CODE_RATE_LIMIT_WINDOW_MS=60000
```

`WORKSPACE_ENCRYPTION_KEY` exactly 32 bytes ka hexadecimal key hona chahiye, yani 64 hex characters.

Development environment mein key generate karne ke liye:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

JWT secrets ke liye:

```powershell
node -e "console.log(require('node:crypto').randomBytes(64).toString('base64'))"
node -e "console.log(require('node:crypto').randomBytes(64).toString('base64'))"
```

LAN access ke liye `CLIENT_URL` mein allowed frontend origins comma-separated de sakte hain:

```env
CLIENT_URL=http://localhost:5173,http://192.168.1.10:5173
```

## Install Dependencies

Root se frontend aur backend dependencies install karein:

```powershell
cd client
npm install

cd ..\server
npm install

cd ..
```

## PostgreSQL Setup

Application ko PostgreSQL admin credentials aur database access chahiye. Docker container ko host se accessible port `5432` par run karein.

Example setup:

```powershell
docker run -d `
  --name coding-postgres `
  -e POSTGRES_USER=postgres `
  -e POSTGRES_PASSWORD=your-postgres-password `
  -e POSTGRES_DB=your-coding-database `
  -p 5432:5432 `
  postgres:latest
```

Container ko stop/start lifecycle script bhi manage karta hai, jab woh script start command ke through start kiya ho:

```powershell
docker start coding-postgres
docker stop coding-postgres
```

## Development

MongoDB aur Docker Desktop start rakhein, phir separate terminals mein frontend aur backend run karein.

Backend:

```powershell
cd server
npm run dev
```

Frontend:

```powershell
cd client
npm run dev
```

Development URLs:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API base: http://localhost:3000/api

## Windows Lifecycle Manager

Project ka easiest Windows startup flow lifecycle scripts se available hai.

```powershell
# Frontend build generate karein
cd client
npm run build
cd ..

# Backend aur built frontend preview start karein
.\playground.bat start

# Saare managed processes aur PostgreSQL container stop karein
.\playground.bat stop
```

PowerShell se directly bhi run kiya ja sakta hai:

```powershell
powershell -ExecutionPolicy Bypass -File .\playground.ps1 -Action start
powershell -ExecutionPolicy Bypass -File .\playground.ps1 -Action stop
```

Lifecycle manager:

- Docker Engine aur `coding-postgres` verify karta hai
- MongoDB Windows service start karta hai agar stopped ho
- Backend ko port `3000` par start karta hai
- Frontend `dist` build ko port `4173` par preview karta hai
- Local aur LAN URLs display karta hai
- Stop par backend/frontend process trees aur manager-started PostgreSQL container stop karta hai
- MongoDB ko stop nahi karta

## Production-style Frontend Preview

```powershell
cd client
npm run build
npm run preview -- --host 0.0.0.0 --port 4173 --strictPort
```

Frontend preview ko backend ke saath same machine ya LAN par access kiya ja sakta hai. Client API requests automatically current browser hostname aur port `3000` par send karti hain.

## Testing

Server tests:

```powershell
cd server
npm test
```

Watch mode:

```powershell
npm run test:watch
```

Frontend lint:

```powershell
cd client
npm run lint
```

Frontend production build:

```powershell
npm run build
```

## API Overview

| Base route | Purpose |
| --- | --- |
| `/api/auth` | Register, login, refresh aur logout |
| `/api/users` | User management |
| `/api/dashboard` | Student dashboard data |
| `/api/questions` | Question listing aur details |
| `/api/code/python` | Python code execution |
| `/api/code/sql` | SQL query execution and judging |
| `/api/submission` | Submission history and result handling |
| `/api/leaderboard` | Leaderboard data |

Main backend route definitions:

- `server/src/routes/auth.routes.js`
- `server/src/routes/questions.routes.js`
- `server/src/routes/python.routes.js`
- `server/src/routes/sql.routes.js`
- `server/src/routes/submission.routes.js`
- `server/src/routes/users.routes.js`
- `server/src/routes/dashboard.routes.js`
- `server/src/routes/leaderboard.routes.js`
- `server/src/routes/admin.routes.js`

## Execution Security

Python execution:

- Docker image `python:3.12`
- Network disabled
- Memory, CPU aur process limits applied
- Container runs with dropped capabilities
- Read-only filesystem
- Container `--rm` ke saath cleanup hota hai

SQL execution:

- Har evaluation ke liye temporary PostgreSQL role aur schema
- Student role ko limited `SELECT`, `INSERT`, `UPDATE` aur `DELETE` privileges
- Evaluation ke baad temporary role/schema cleanup
- AES-256-GCM se workspace credentials encrypt kiye jaate hain

## Troubleshooting

### Backend MongoDB se connect nahi ho raha

- MongoDB Windows service running hai ya nahi check karein:

```powershell
Get-Service MongoDB
Start-Service MongoDB
```

- `MONGO_URI` aur database name verify karein.

### PostgreSQL container missing hai

```powershell
docker ps -a --filter "name=coding-postgres"
docker start coding-postgres
```

Agar container missing hai, PostgreSQL setup section ke example se recreate karein.

### Docker Engine unavailable hai

- Docker Desktop manually start karein
- `docker info` run karke engine status verify karein
- Restart ke baad `.\playground.bat start` dobara run karein

### Port already in use

Check karein port `3000` ya `4173` pe koi aur process running to nahi:

```powershell
Get-NetTCPConnection -LocalPort 3000,4173 -State Listen
```

Lifecycle manager ki stale state ho to:

```powershell
.\playground.bat stop
.\playground.bat start
```

### Frontend build missing

Lifecycle start se pehle build banana zaroori hai:

```powershell
cd client
npm run build
cd ..
.\playground.bat start
```

### CORS ya LAN issue

- Backend `server/.env` mein `CLIENT_URL` check karein
- LAN IP origin ko comma-separated CORS list mein add karein
- Frontend aur backend machine par firewall ports `3000` aur `5173/4173` allow karein

### Environment key error

`WORKSPACE_ENCRYPTION_KEY` exactly 64-character hexadecimal string honi chahiye:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Scripts

### Client

| Command | Description |
| --- | --- |
| `npm run dev` | Vite development server |
| `npm run build` | Production build in `client/dist` |
| `npm run preview` | Built frontend preview |
| `npm run lint` | ESLint validation |

### Server

| Command | Description |
| --- | --- |
| `npm run dev` | Nodemon ke saath development server |
| `npm start` | Production-style Node server |
| `npm test` | Vitest test suite |
| `npm run test:watch` | Interactive Vitest watch mode |

## Contributing

1. Feature ke liye separate branch banayein
2. Existing folder/feature structure follow karein
3. Small, focused commits rakhein
4. Change se related tests aur lint run karein
5. Pull request mein setup ya behavior changes clearly document karein
