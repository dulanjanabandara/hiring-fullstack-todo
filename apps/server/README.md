# Todo App — Backend

Express + TypeScript REST API with MongoDB (Mongoose) for managing TODO items.

## Prerequisites

- **Node.js** >= 18
- **MongoDB** running locally or a MongoDB Atlas cluster

## Setup

1. From the **workspace root**, install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the **workspace root** (see `.env.example`):

   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your MongoDB connection string:

   ```env
   NODE_ENV=development
   PORT=8000
   DATABASE_LOCAL=mongodb://localhost:27017/todos
   ```

## Running the Server

From the workspace root:

```bash
npm run start:server
```

The server starts at `http://localhost:8000`.

## API Endpoints

| Method | Endpoint              | Description                       | Request Body                                     |
| ------ | --------------------- | --------------------------------- | ------------------------------------------------ |
| GET    | `/api/todos`          | Get all todos (newest first)      | —                                                |
| POST   | `/api/todos`          | Create a new todo                 | `{ "title": "string", "description": "string" }` |
| PUT    | `/api/todos/:id`      | Update a todo's title/description | `{ "title": "string", "description": "string" }` |
| PATCH  | `/api/todos/:id/done` | Toggle the done status            | —                                                |
| DELETE | `/api/todos/:id`      | Delete a todo                     | —                                                |

### Response Format

All successful responses follow this structure:

```json
{
  "status": "success",
  "data": { ... }
}
```

Error responses:

```json
{
  "status": "fail",
  "message": "Error description"
}
```

### Database Model

```json
{
  "_id": "ObjectId",
  "title": "string (required)",
  "description": "string (optional)",
  "done": "boolean (default: false)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

## MongoDB Connection Notes

- **Local MongoDB**: Install and run MongoDB locally. The default connection string is `mongodb://localhost:27017/todos`.
- **MongoDB Atlas**: Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas), get the connection string, and set it in `.env`.
- The database and `todos` collection are created automatically on first write, no manual setup needed.

## Project Structure

```
apps/server/src/
├── features/
│   └── todos/
│       ├── todo.schema.ts       # Mongoose model & TypeScript interface
│       ├── todo.controller.ts   # Route handler functions
│       ├── todo.routes.ts       # Express router
│       ├── todo.validators.ts   # Zod validation schemas
│       └── requests.http        # HTTP file for testing endpoints
├── utils/
│   ├── appError.ts              # Custom error class
│   ├── errorHandler.ts          # Global error handling middleware
│   └── validate.ts              # Zod validation middleware
├── main.ts                      # Express app setup & middleware
└── server.ts                    # Server entry point & DB connection
```

## Assumptions & Limitations

- Authentication/authorization is not implemented. All endpoints are public.
- No pagination on the `GET /api/todos` endpoint, returns all todos.
- The `done` field is toggled server-side (flips current value), the client does not send the desired state.
- Input validation is handled by Zod middleware; Mongoose schema validation serves as a secondary safeguard.
- The `.env` file must be in the workspace root (not inside `apps/server/`), as `dotenv` resolves relative to `process.cwd()`.
