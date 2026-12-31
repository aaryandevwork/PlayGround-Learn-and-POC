# PlayGround - Learn & Practice

PlayGround is a full-stack coding practice platform where students can solve Python and SQL problems, review submissions, track progress, and participate in a leaderboard. Administrators can manage questions, users, submissions, and dashboard statistics.

Python code is executed inside isolated Docker containers. SQL submissions are evaluated in temporary, restricted PostgreSQL workspaces.

## Highlights

- JWT authentication with access and refresh token rotation
- Student dashboard, question library, submission history, profile, and leaderboard
- Python editor powered by Monaco Editor
- SQL editor with PostgreSQL-backed evaluation
- Docker-isolated Python execution
- Admin dashboard, question management, user management, and submission management
- MongoDB for application data
- PostgreSQL for coding workspaces
- Dark and light theme support
- Windows lifecycle scripts for backend, frontend, MongoDB, and PostgreSQL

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
React Frontend :5173 (development) / :4173 (preview)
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
|       |-- app/             # Application shell and Redux store
|       |-- features/        # Auth, dashboard, questions, editors, admin, etc.
|       |-- routes/          # Public, student, and admin routes
|       |-- config/          # Axios configuration
|       `-- shared/          # Shared components and constants
|-- server/
|   |-- src/
|   |   |-- controllers/     # HTTP request handlers
|   |   |-- routes/          # Express route definitions
|   |   |-- services/        # Python, SQL, and workspace services
|   |   |-- models/          # MongoDB models
|   |   |-- middlewares/     # Authentication middleware
|   |   |-- config/          # MongoDB, PostgreSQL, and environment config
|   |   |-- scripts/         # Database migrations
|   |   `-- tests/           # Vitest test suites
|   `-- .env.example
|-- playground.ps1            # Windows lifecycle manager
|-- playground.bat           # Windows start/stop wrapper
`-- README.md
```

## Prerequisites

- Node.js 20 LTS or newer
- npm
- MongoDB Community Server
- Docker Desktop
- PostgreSQL container named `coding-postgres`
- Git

On Windows, MongoDB must be registered as a Windows service named `MongoDB`. The lifecycle manager uses this service name.

The PostgreSQL container must already exist. The lifecycle manager starts an existing `coding-postgres` container but does not create it.

## Environment Setup

Copy the server environment template:

```powershell
cd server
Copy-Item .env.example .env
```

Update `server/.env` with local configuration:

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

PYTHON_EXECUTION_CONCURRENCY=5
PYTHON_EXECUTION_QUEUE_LIMIT=20
PYTHON_EXECUTION_QUEUE_TIMEOUT_MS=30000
CODE_RATE_LIMIT_MAX=60
CODE_RATE_LIMIT_WINDOW_MS=60000
```

Use long, unpredictable values for the JWT secrets.

For LAN access, add allowed frontend origins to `CLIENT_URL` as a comma-separated list:

```env
CLIENT_URL=http://localhost:5173,http://192.168.1.10:5173
```

The server listens on port `3000` even though `PORT` is included in the environment template.

## Install Dependencies

Install frontend and backend dependencies:

```powershell
cd client
npm install

cd ..\server
npm install

cd ..
```

## PostgreSQL Setup

The application requires PostgreSQL admin credentials and access to a PostgreSQL database. Run the container with host port `5432`:

```powershell
docker run -d `
  --name coding-postgres `
  -e POSTGRES_USER=postgres `
  -e POSTGRES_PASSWORD=your-postgres-password `
  -e POSTGRES_DB=your-coding-database `
  -p 5432:5432 `
  postgres:latest
```

The container can be started or stopped manually:

```powershell
docker start coding-postgres
docker stop coding-postgres
```

## Development

Start Docker Desktop and MongoDB, then run the backend and frontend in separate terminals.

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

Build the frontend before starting the lifecycle-managed preview:

```powershell
cd client
npm run build
cd ..

.\playground.bat start
.\playground.bat stop
```

PowerShell can invoke the lifecycle script directly:

```powershell
powershell -ExecutionPolicy Bypass -File .\playground.ps1 -Action start
powershell -ExecutionPolicy Bypass -File .\playground.ps1 -Action stop
```

The lifecycle manager:

- Verifies that Docker Engine is running
- Starts an existing `coding-postgres` container when required
- Starts the MongoDB Windows service when stopped
- Starts the backend on port `3000`
- Serves the frontend build on port `4173`
- Displays local and LAN URLs
- Stops managed backend and frontend processes
- Stops PostgreSQL only when the manager started it
- Leaves MongoDB running

## Frontend Preview

```powershell
cd client
npm run build
npm run preview -- --host 0.0.0.0 --port 4173 --strictPort
```

The frontend sends API requests to the current browser hostname on port `3000`.

## Testing

Run server tests:

```powershell
cd server
npm test
```

Run server tests in watch mode:

```powershell
npm run test:watch
```

Run frontend lint:

```powershell
cd client
npm run lint
```

Create a frontend production build:

```powershell
npm run build
```

## API Routes

All routes below are prefixed by the mount points configured in `server/src/app/app.js`.

### Authentication - `/api/auth`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/auth` | No | Health-style authentication check |
| POST | `/api/auth/register` | No | Register a student |
| POST | `/api/auth/login` | No | Log in and create tokens |
| GET | `/api/auth/me` | Required | Get the authenticated user |
| POST | `/api/auth/refresh` | Refresh cookie | Rotate the access token |
| POST | `/api/auth/logout` | No | Clear authentication cookies |

### Python Code - `/api/code`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/code/python` | Required | Run Python code with optional user input |
| POST | `/api/code/python/submit` | Required | Submit Python code for hidden test-case evaluation |

### SQL Code - `/api/code`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/code/sql` | Required | Execute a free-form SQL query |
| POST | `/api/code/sql/submit` | Required | Submit SQL for question evaluation |
| POST | `/api/code/sql/run` | Required | Run SQL against an evaluation workspace |
| GET | `/api/code/sql/:questionId/schema` | Required | Get a SQL question's database schema |

### Questions - `/api/questions`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/questions` | Admin | Create a question |
| GET | `/api/questions` | Required | Get published questions |
| GET | `/api/questions/stats` | Required | Get question statistics |
| POST | `/api/questions/import` | Admin | Import questions in bulk |
| GET | `/api/questions/export` | Admin | Export questions |
| PATCH | `/api/questions/:id/publish-status` | Admin | Publish or unpublish a question |
| GET | `/api/questions/:id` | Required | Get a published question |
| GET | `/api/questions/admin/:id` | Admin | Get complete question data for an administrator |
| PATCH | `/api/questions/:id` | Admin | Update a question |
| DELETE | `/api/questions/:id` | Admin | Delete a question |

### Submissions - `/api/submission`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/submission/me` | Required | Get submissions for the authenticated student |
| GET | `/api/submission/:id` | Required | Get a specific submission |
| GET | `/api/submission/admin` | Admin | Get all submissions |
| DELETE | `/api/submission/admin` | Admin | Delete selected submissions |
| GET | `/api/submission/admin/:id` | Admin | Get a submission by ID for an administrator |

### Users - `/api/users`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/users` | Admin | Get all users |
| PATCH | `/api/users/:id/password` | Admin | Change a user's password |
| PATCH | `/api/users/:id` | Admin | Update a user's profile |
| DELETE | `/api/users/:id` | Admin | Delete a user |

### Dashboard - `/api/dashboard`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/dashboard/student` | Required | Get student dashboard data |
| GET | `/api/dashboard/admin` | Admin | Get admin dashboard data |

### Leaderboard - `/api/leaderboard`

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/leaderboard` | Required | Get leaderboard standings |

### Admin Route Module

`server/src/routes/admin.routes.js` defines:

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/dashboard` | Admin | Get admin dashboard data |

This module is not currently mounted in `server/src/app/app.js`. The active dashboard route is `/api/dashboard/admin`.

## Execution Security

Python execution:

- Uses the `python:3.12` Docker image
- Disables container networking
- Applies memory, CPU, and process limits
- Runs with dropped capabilities
- Uses a read-only filesystem
- Removes containers after execution

SQL execution:

- Creates a temporary PostgreSQL role and schema for each evaluation
- Grants only required table and sequence operations
- Uses restricted temporary workspaces
- Cleans up temporary roles and schemas after evaluation

## Troubleshooting

### MongoDB does not connect

Check the MongoDB Windows service:

```powershell
Get-Service MongoDB
Start-Service MongoDB
```

Also verify `MONGO_URI` in `server/.env`.

### PostgreSQL container is missing

```powershell
docker ps -a --filter "name=coding-postgres"
docker start coding-postgres
```

If it does not exist, recreate it using the PostgreSQL setup example.

### Docker Engine is unavailable

- Start Docker Desktop manually
- Run `docker info` to verify the engine
- Start the project again after Docker is ready

### A port is already in use

Check ports `3000` and `4173`:

```powershell
Get-NetTCPConnection -LocalPort 3000,4173 -State Listen
```

Stop the managed application before starting again:

```powershell
.\playground.bat stop
.\playground.bat start
```

### The frontend build is missing

Build the frontend before using lifecycle start:

```powershell
cd client
npm run build
cd ..
.\playground.bat start
```

### CORS or LAN access fails

- Check `CLIENT_URL` in `server/.env`
- Add the LAN frontend origin as a comma-separated CORS entry
- Allow ports `3000`, `5173`, and `4173` through the local firewall

## Client Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `client/dist` |
| `npm run preview` | Preview the built frontend |
| `npm run lint` | Run ESLint |

## Server Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npm start` | Start the Node.js server |
| `npm test` | Run the Vitest test suite |
| `npm run test:watch` | Run Vitest in watch mode |

## Contributing

1. Create a separate branch for each feature or fix
2. Follow the existing feature-based frontend structure
3. Keep commits small and focused
4. Run relevant tests and lint checks
5. Document setup or behavior changes in the pull request
