# Todo App — Frontend

React + TypeScript single-page application for managing TODO items, built with Material UI and TanStack Query.

## Prerequisites

- **Node.js** >= 18
- **Backend server** running at `http://localhost:8000` (see `apps/server/README.md`)

## Setup

1. From the **workspace root**, install dependencies:

   ```bash
   npm install
   ```

2. Ensure the backend server is running — the client connects to `http://localhost:8000/api`.

## Running the Client

From the workspace root:

```bash
npm run start:client
```

The app starts at `http://localhost:4200`.

### Running Both Client & Server Together

```bash
npm run dev
```

This starts both apps in parallel using Nx.

## Features

- View all todos in a table with real-time counts (Total, Done, In Progress)
- Create new todos with title and optional description
- Edit existing todos (title and description)
- Toggle done/undone status via a switch toggle
- Delete todos with a single click
- Completed todos shown with strikethrough and faded styling
- Optimistic UI updates on toggle and delete (instant feedback, auto-rollback on failure)
- Skeleton loading states while fetching data
- Empty state when no todos exist
- Toast notifications for all success and error events
- Soft warnings when title or description contains only numbers
- Client-side form validation (title required, cannot be blank)
- Responsive layout, stacks vertically on mobile, side-by-side on desktop

## Tech Stack

| Library           | Purpose                           |
| ----------------- | --------------------------------- |
| React 19          | UI framework                      |
| TypeScript        | Type safety                       |
| Material UI (MUI) | Component library                 |
| TanStack Query    | Server state management & caching |
| React Hook Form   | Form state & validation           |
| Axios             | HTTP client                       |

## Project Structure

```
apps/client/src/
├── api/
│   └── todos.api.ts             # Typed API calls (axios)
├── types/
│   └── todo.types.ts            # Shared TypeScript interfaces
├── features/
│   └── todos/
│       ├── hooks/
│       │   └── useTodos.ts      # TanStack Query hooks (queries + mutations)
│       ├── TodoTable.tsx         # Left panel — todo list table
│       ├── TodoRow.tsx           # Single table row with toggle, edit, delete
│       └── TodoForm.tsx          # Right panel — create/edit form
├── app/
│   └── app.tsx                  # Root component (layout, snackbar)
└── main.tsx                     # Entry point (providers)
```

## Assumptions & Limitations

- The backend API base URL (`http://localhost:8000`) is hardcoded in `todos.api.ts`. In a production setup, this would be an environment variable.
- No routing. The app is a single page. If multiple pages were needed, React Router would be added.
- No authentication. The app assumes all users have access to all todos.
- State management is handled entirely by TanStack Query (server state) and local `useState` (UI state). No Redux, Zustand, or Context API is used.
- Form validation is client-side only; the server has its own Zod validation as a secondary safeguard.
- The app is optimized for modern browsers, no IE11 support.
