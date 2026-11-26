# Axiom 2.0 — Development Phase 0

## 1. Overview

Axiom 2.0 is designed as a modular monolith containing 14 distinct logical modules running within a single unified backend application, complemented by a modern web frontend in a single monorepository.

## 2. Monorepo Structure

```
Axiom/
├── apps/
│   ├── backend/                     # Modular monolith backend (Fastify + TypeScript + Prisma)
│   │   ├── prisma/                  # Prisma PostgreSQL schema
│   │   ├── src/
│   │   │   ├── common/              # Shared infrastructure (errors, health checks)
│   │   │   ├── config/              # Environment config and centralized logger
│   │   │   ├── modules/             # 14 distinct logical modules
│   │   │   │   ├── 01-identity-access/
│   │   │   │   ├── 02-participant-management/
│   │   │   │   ├── 03-programme-administration/
│   │   │   │   ├── 04-project-catalogue/
│   │   │   │   ├── 05-application-selection/
│   │   │   │   ├── 06-team-membership/
│   │   │   │   ├── 07-milestones-deliverables/
│   │   │   │   ├── 08-evaluation-scoring/
│   │   │   │   ├── 09-feedback-publication/
│   │   │   │   ├── 10-communication-notifications/
│   │   │   │   ├── 11-announcements/
│   │   │   │   ├── 12-administration-oversight/
│   │   │   │   ├── 13-audit-accountability/
│   │   │   │   └── 14-privacy-retention/
│   │   │   ├── app.ts               # Application factory & module registration
│   │   │   └── index.ts             # Backend entry point
│   │   └── test/                    # Integration and unit tests
│   └── frontend/                    # Single-page web application (React + Vite + Tailwind)
│       ├── src/
│       │   ├── App.tsx
│       │   └── main.tsx
│       └── test/
├── .env.example                     # Root environment template
├── .gitignore
└── package.json                     # Monorepo workspaces definition
```

## 3. Getting Started

### Prerequisites

- Node.js >= 20 (v26+ supported)
- npm >= 10
- PostgreSQL database instance

### Setup

1. Clone the repository and install all dependencies:
   ```bash
   npm install
   ```
2. Copy environment examples:

   **PowerShell:**

   ```powershell
   Copy-Item apps/backend/.env.example apps/backend/.env
   Copy-Item apps/frontend/.env.example apps/frontend/.env
   ```

   **Windows Command Prompt:**

   ```cmd
   copy apps\backend\.env.example apps\backend\.env
   copy apps\frontend\.env.example apps\frontend\.env
   ```

   **Unix-compatible shell:**

   ```bash
   cp apps/backend/.env.example apps/backend/.env
   cp apps/frontend/.env.example apps/frontend/.env
   ```

### Running Locally

- Run backend development server:
  ```bash
  npm run dev:backend
  ```
- Run frontend development server:
  ```bash
  npm run dev:frontend
  ```

### Verification & Testing

- Run test suites across all workspaces:
  ```bash
  npm run test
  ```
- Type check:
  ```bash
  npm run typecheck
  ```
- Build all packages:
  ```bash
  npm run build
  ```
