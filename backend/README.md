# AlgoArena Backend (Node.js + Express + MySQL)

This is the Node.js/Express backend for AlgoArena, migrated from the original
Spring Boot backend. It exposes the same REST API shape and endpoint URLs so
the existing React frontend requires minimal changes.

## Tech Stack

- Node.js + Express.js
- MySQL via `mysql2` (raw parameterized SQL, no ORM)
- JWT authentication (`jsonwebtoken`)
- Password hashing with `bcryptjs`

## Setup

1. **Create the database**

   ```bash
   mysql -u root -p < database/schema.sql
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your MySQL credentials:

   ```bash
   cp .env.example .env
   ```

4. **Run the server**

   ```bash
   npm start
   # or, for auto-restart on file changes:
   npm run dev
   ```

   On first run, a default admin account is created automatically
   (mirrors the original Spring Boot `AdminInitializer`):

   - Email: `admin@algoarena.com`
   - Password: `admin123`

The server listens on `http://localhost:5000` by default.

## Architecture

```
Request → Route → Controller → Service → Model (raw SQL) → MySQL
```

- **routes/** — endpoint definitions only
- **controllers/** — request/response handling
- **services/** — business logic
- **models/** — parameterized SQL queries (data access layer)
- **middleware/** — JWT auth (`authMiddleware.js`) and centralized error
  handling (`errorMiddleware.js`)

## Authentication

- `POST /api/auth/register` and `POST /api/auth/login` are public.
- All other routes that mutate data, or return user-specific data, require
  `Authorization: Bearer <token>`.
- Admin-only routes (creating/updating/deleting problems, creating contests,
  creating test cases, the admin dashboard) additionally require the
  authenticated user's role to be `ADMIN`.

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register a new user |
| POST | `/api/auth/login` | — | Log in, returns a JWT |
| GET | `/api/auth/profile` | user | Get the logged-in user's profile |
| GET | `/api/problems` | — | List all problems |
| GET | `/api/problems/:id` | — | Get a single problem |
| POST | `/api/problems` | admin | Create a problem |
| PUT | `/api/problems/:id` | admin | Update a problem |
| DELETE | `/api/problems/:id` | admin | Delete a problem |
| GET | `/api/testcases/problem/:problemId` | — | List test cases for a problem |
| POST | `/api/testcases` | admin | Add a test case |
| GET | `/api/contests` | — | List all contests |
| GET | `/api/contests/:id` | — | Get a single contest |
| POST | `/api/contests` | admin | Create a contest |
| POST | `/api/contest-registration/:userId/:contestId` | user | Register for a contest |
| GET | `/api/contest-registration/user/:userId` | — | List a user's contest registrations |
| POST | `/api/submissions` | user | Submit code for a problem |
| GET | `/api/submissions` | — | List all submissions |
| GET | `/api/submissions/:id` | — | Get a single submission |
| GET | `/api/submissions/user/:userId` | — | List a user's submissions |
| GET | `/api/submissions/problem/:problemId` | — | List submissions for a problem |
| GET | `/api/leaderboard` | — | Get the global leaderboard |
| GET | `/api/leaderboard/user/:userId` | — | Get one user's leaderboard entry |
| POST | `/api/leaderboard` | user | Create/update a leaderboard entry |
| GET | `/api/dashboard/:userId` | user | Get a user's dashboard stats |
| GET | `/api/profile/:userId` | user | Get a user's public profile |
| GET | `/api/admin/dashboard` | admin | Get platform-wide stats |

## Known Limitations (carried over from the original project)

- **Code execution is simulated, not real.** The original Spring Boot
  `CodeExecutionService` never compiled or ran submitted code — it just
  checked whether the submitted text contained the string
  `System.out.println` and returned a canned "Accepted"/"Wrong Answer"
  result. This behavior is preserved exactly rather than inventing a real
  sandboxed judge, per the migration brief.
- **Dashboard fields with no real backing data** (`globalRank`,
  `codingStreak`, `longestStreak`, `mediumSolved`, `hardSolved`,
  `weeklyActivity`) were hardcoded to `0` in the original `DashboardService`
  as "temporary values." They're still hardcoded here for the same reason —
  there was no logic to migrate.
- **No endpoint to list all users.** The original backend only ever exposed
  aggregate user counts via the admin dashboard endpoint, never a
  list/search/edit endpoint for individual users. This migration does not
  invent one.
