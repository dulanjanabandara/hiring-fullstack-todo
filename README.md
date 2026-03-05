# Fullstack Todo App

A fullstack TODO application built with **React**, **Express**, **TypeScript**, and **MongoDB**, managed as an **Nx monorepo**.

## Quick Start

### Prerequisites

- Node.js >= 18
- MongoDB running locally (or a MongoDB Atlas connection string)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Create .env from example
cp .env.example .env

# 3. Update .env with your MongoDB connection string

# 4. Start both client and server
npm run dev
```

- **Frontend**: http://localhost:4200
- **Backend**: http://localhost:8000

## Project Structure

```
hiring-fullstack-todo/
├── apps/
│   ├── client/          # React frontend (MUI, TanStack Query)
│   └── server/          # Express backend (Mongoose, Zod)
├── .env.example         # Environment variable template
├── package.json         # Workspace scripts & dependencies
└── nx.json              # Nx monorepo configuration
```

See individual README files for detailed documentation:

- [Frontend README](apps/client/README.md)
- [Backend README](apps/server/README.md)

## Available Scripts

| Script                 | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start both client and server in parallel |
| `npm run start:client` | Start only the frontend (port 4200)      |
| `npm run start:server` | Start only the backend (port 8000)       |
| `npm run build`        | Build both apps                          |
| `npm run test`         | Run tests for both apps                  |
| `npm run lint`         | Lint both apps                           |

## Environment Variables

Copy `.env.example` to `.env` in the workspace root and configure:

| Variable         | Description                     | Default                           |
| ---------------- | ------------------------------- | --------------------------------- |
| `NODE_ENV`       | Environment mode                | `development`                     |
| `PORT`           | Backend server port             | `8000`                            |
| `DATABASE_LOCAL` | MongoDB local connection string | `mongodb://localhost:27017/todos` |

## Tech Stack

| Layer    | Technology                                                         |
| -------- | ------------------------------------------------------------------ |
| Frontend | React 19, TypeScript, Material UI, TanStack Query, React Hook Form |
| Backend  | Express, TypeScript, Mongoose, Zod                                 |
| Database | MongoDB                                                            |
| Tooling  | Nx monorepo, Webpack, ESLint                                       |
