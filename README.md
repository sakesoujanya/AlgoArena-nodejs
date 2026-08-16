# AlgoArena

AlgoArena is a competitive programming platform: browse algorithmic problems,
submit solutions, join contests, and track your progress on a leaderboard.

This repository was **migrated** from an original Spring Boot backend to a
Node.js/Express + MySQL backend, while keeping the React frontend and all
existing functionality, pages, and user flows intact.

```
Before:  React Frontend  +  Spring Boot Backend  +  MySQL
After:   React Frontend  +  Node.js/Express Backend  +  MySQL
```

## Features

- User registration & login (JWT-based authentication)
- Browse, create, update, and delete coding problems (admin)
- Manage test cases per problem (admin)
- Submit solutions and see accepted/wrong-answer results
- Contests: browse, create (admin), and register for contests
- Global leaderboard
- Per-user dashboard with submission/acceptance stats
- User profile
- Admin dashboard with platform-wide stats, and admin management pages for
  problems, contests, and users

## Technology Stack

**Frontend**
- React.js (JavaScript/JSX)
- React Router
- Axios
- HTML / CSS (Tailwind CSS)
- Vite

**Backend**
- Node.js + Express.js
- REST APIs
- JWT authentication
- bcryptjs for password hashing

**Database**
- MySQL
- Raw parameterized SQL via `mysql2` (no ORM)

## Architecture

```
React (Axios)
      │
      ▼
Express Route  →  Controller  →  Service  →  Model (raw SQL)  →  MySQL
      │
      ▼
 JSON Response
```

- **Routes** define endpoints only.
- **Controllers** handle request/response and input validation.
- **Services** hold business logic.
- **Models** are the data-access layer — parameterized SQL queries against MySQL.
- **Middleware** handles JWT authentication/authorization and centralized error responses.

## Folder Structure

```
AlgoArena/
├── frontend/          React + Vite app
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       └── services/  Axios API client + one service module per resource
│
└── backend/           Node.js + Express + MySQL app
    ├── database/
    │   └── schema.sql
    └── src/
        ├── config/       MySQL connection pool
        ├── controllers/
        ├── routes/
        ├── services/
        ├── models/       Raw SQL data access
        ├── middleware/   JWT auth + error handling
        ├── utils/        JWT sign/verify helper
        ├── app.js
        └── server.js
```

## Getting Started

### 1. Database

```bash
mysql -u root -p < backend/database/schema.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env      # fill in your MySQL credentials
npm install
npm start
```

The API runs on `http://localhost:5000`. A default admin account
(`admin@algoarena.com` / `admin123`) is created automatically on first run.

### 3. Frontend

```bash
cd frontend
cp .env.example .env      # optional: override VITE_API_URL
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

## Environment Variables

**backend/.env**

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server listens on | `5000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | *(your password)* |
| `DB_NAME` | Database name | `algoarena` |
| `JWT_SECRET` | Secret used to sign JWTs | *(any long random string)* |
| `CLIENT_URL` | Frontend origin, used for CORS | `http://localhost:5173` |

**frontend/.env**

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000/api` |

## API Overview

See [`backend/README.md`](./backend/README.md) for the full endpoint list.
Endpoint paths and request/response shapes were kept as close as possible to
the original Spring Boot API so the frontend needed minimal changes.

## Authentication Flow

**Register**
```
React → POST /api/auth/register → validate → hash password (bcrypt)
      → store user (role: USER) → "User Registered Successfully"
```

**Login**
```
React → POST /api/auth/login → find user by email → compare password (bcrypt)
      → sign JWT → { token, role }
```

**Protected request**
```
React → Authorization: Bearer <token> → authMiddleware verifies JWT
      → req.user = { id, email, role } → controller
```

Admin-only routes additionally check `req.user.role === "ADMIN"`.

## What Changed From the Original Project

A migration like this is a good opportunity to fix small pre-existing issues
without changing behavior or redesigning the app. The following were fixed:

1. **`GET /api/auth/profile` no longer returns the bcrypt password hash.**
   The original Spring Boot endpoint returned the full `User` entity,
   including the hashed password, in the JSON response. This migration
   excludes it.
2. **Real route protection.** The original Spring Boot `SecurityConfig`
   `permitAll()`'d every `/api/**` route, so nothing was actually enforced
   server-side (only client-side, in the React router guards). This
   migration adds real JWT + role checks on the backend for
   writes/admin/user-specific routes.
3. **Two frontend bugs fixed:**
   - `Submissions.jsx` and `Profile.jsx` called
     `submissionService.getSubmissionsByUser(...)`, a method that didn't
     exist on the service (only `getUserSubmissions` did). An alias was
     added so both page and service agree.
   - `ContestCard.jsx` called `contestService.registerForContest(contestId)`
     with only one argument, but the endpoint (and service function) require
     `(userId, contestId)`. Fixed to pass the logged-in user's id.
4. **Four previously-empty page/layout stubs were implemented and wired
   into routing:** `AdminLayout.jsx`, `ManageProblems.jsx`,
   `ManageContests.jsx`, `ManageUsers.jsx`, and `Reports.jsx` were all
   0-byte files in the original upload and were never reachable from the
   router. They're now functional pages backed by the existing API.

## Functionality That Could Not Be Migrated Exactly

- **Code execution/judging is simulated, not real**, exactly as it was in
  the original project. The original `CodeExecutionService` never actually
  compiled or ran code — it checked submitted text for the literal string
  `System.out.println` and returned a canned result. This is preserved as-is
  rather than building a real sandboxed judge, which the original project
  never had either.
- **Several dashboard stats are hardcoded to 0** (`globalRank`,
  `codingStreak`, `longestStreak`, `mediumSolved`, `hardSolved`,
  `weeklyActivity`), because the original `DashboardService` hardcoded them
  as "Temporary values" too — there was no real logic to port over.
- **Leaderboard entries don't have `rank`, `country`, or `rating` fields**
  (the frontend's `Leaderboard.jsx` optionally displays these). The original
  `Leaderboard` JPA entity never had these fields either — only
  `problemsSolved`, `score`, and a linked `user`. The frontend degrades
  gracefully (shows blank) for the missing fields, same as it did against
  the original backend.
- **No endpoint exists to list all users** for the "Manage Users" admin
  page — only aggregate counts. This was true of the original Spring Boot
  API as well (`UserRepository` had no controller exposing `findAll()`).
  Rather than inventing new backend behavior beyond the scope of a 1:1
  migration, the Manage Users page shows what's actually available (total
  count) and documents the gap in the UI itself.
