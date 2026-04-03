# Task Management System

Production-ready full-stack task management system built with TypeScript across the stack. The project includes a layered Express backend with Prisma/PostgreSQL and a Next.js frontend with silent authentication refresh, protected task management, search, filtering, and pagination.

## Project Overview

This project implements:

- JWT authentication with short-lived access tokens
- Refresh-token rotation using secure `httpOnly` cookies
- Task CRUD scoped to the authenticated user
- Search, status filtering, and pagination
- Next.js dashboard with modal-based task create/edit flows
- Clean architecture and reviewer-friendly project structure

## Tech Stack

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod
- bcryptjs
- JWT

### Frontend

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Query
- Zustand
- React Hook Form

## Architecture

### Backend Architecture

```text
Routes
  -> Controller
    -> Service
      -> Repository
        -> Prisma/PostgreSQL

Cross-cutting layers:
- Middleware: auth, validation, error handling, not found
- Utils: JWT, hashing, cookies, pagination, API response
```

### Frontend Architecture

```text
Next.js App Router pages
  -> Components
    -> React Query hooks
      -> Axios API client

State:
- Zustand for in-memory auth session
- React Query for server-state caching and mutations
```

### System Flow

```mermaid
flowchart LR
  A["Client Login/Register"] --> B["Backend Auth Controller"]
  B --> C["Auth Service"]
  C --> D["Auth Repository"]
  D --> E["PostgreSQL via Prisma"]
  C --> F["JWT Access Token"]
  C --> G["Refresh Token Cookie"]
  H["Dashboard Requests"] --> I["Axios Client with Access Token"]
  I --> J["Protected Task APIs"]
  J --> K["Task Service/Repository"]
  I --> L["401 Response"]
  L --> M["Silent /auth/refresh"]
  M --> G
  M --> F
```

## API Endpoints

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

### Tasks

- `GET /tasks?page=1&limit=10&status=pending&search=report`
- `POST /tasks`
- `GET /tasks/:id`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`
- `PATCH /tasks/:id/toggle`

## API Response Shape

Successful responses use a consistent format:

```json
{
  "success": true,
  "message": "Task fetched successfully",
  "data": {}
}
```

Error responses use:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {}
}
```

## Folder Structure

```text
.
├── backend
│   ├── prisma
│   └── src
│       ├── config
│       ├── middleware
│       ├── modules
│       │   ├── auth
│       │   └── tasks
│       ├── shared
│       ├── types
│       └── utils
├── frontend
│   └── src
│       ├── app
│       ├── components
│       ├── hooks
│       ├── lib
│       ├── store
│       └── types
└── docker-compose.yml
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Start PostgreSQL

Use local PostgreSQL or Docker:

```bash
docker compose up -d
```

### 3. Configure environment

Copy:

- [`backend/.env.example`](/C:/Users/shubham/Downloads/Earnest/backend/.env.example) to `backend/.env`
- [`frontend/.env.example`](/C:/Users/shubham/Downloads/Earnest/frontend/.env.example) to `frontend/.env.local`

Also copy root [`.env.example`](/C:/Users/shubham/Downloads/Earnest/.env.example) if you prefer a shared reference.

### 4. Run Prisma

```bash
npm run prisma:generate -w backend
npm run prisma:migrate -w backend
```

### 5. Start the apps

```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

Backend runs on `http://localhost:5000`

## Authentication Notes

- Access tokens are kept in frontend memory only via Zustand.
- Refresh tokens are stored in secure `httpOnly` cookies.
- When the backend returns `401`, the frontend attempts silent refresh via `POST /auth/refresh`.
- Refresh tokens are rotated on login/register/refresh and revoked on logout.

## Backend Notes

- Task data is always scoped by `userId`.
- Validation is handled with Zod before business logic runs.
- Errors return `400`, `401`, and `404` appropriately.
- Repository methods are isolated from controllers to keep business logic testable and scalable.

## Verification

Completed locally:

- Backend TypeScript lint: `npm run lint -w backend`
- Backend build: `npm run build -w backend`
- Frontend TypeScript lint: `npm run lint -w frontend`

Note:

- `next build` may require elevated permissions in this environment because the sandbox can block child-process spawning on Windows.
- Prisma client generation requires network access once to fetch Prisma engine binaries.
