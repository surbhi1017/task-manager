# MERN Task Manager

A production-ready task manager built with MongoDB Atlas, Express, React, Vite, Tailwind CSS, JWT authentication, and Mongoose.

## Features

- JWT register/login with bcrypt password hashing and persistent client sessions
- Protected API and React routes
- Per-user task authorization for create/read/update/delete operations
- Task CRUD, completion toggles, and bulk deletion of completed tasks
- Filtering by all, pending, and completed
- Search by title and description
- Sorting by newest, oldest, priority, and due date
- Statistics for total, completed, pending, and overdue tasks
- Responsive Tailwind UI with toast notifications, loading states, modals, and form validation
- Express MVC structure with validation middleware, JWT middleware, global error handler, Helmet, CORS, Morgan, and dotenv

## Project Structure

```text
backend/    Express API, Mongoose models, controllers, middleware, routes
frontend/   React + Vite client
```

## Prerequisites

- Node.js 20 LTS or newer
- npm 10 or newer
- A MongoDB Atlas cluster with a database user and network access configured
- A long random `JWT_SECRET` value for signing access tokens

## Getting Started

### 1. Install dependencies

Install the root development helper and then install each application package:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

Alternatively, run the helper script after the root install:

```bash
npm run install:all
```

### 2. Configure environment variables

Copy the examples and fill in your MongoDB Atlas URI and JWT secret:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend variables:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/task-manager?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Frontend variables:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Verify MongoDB Atlas configuration

Use a MongoDB Atlas URI in `backend/.env` that includes a valid database user, password, cluster hostname, and database name. The backend validates `MONGO_URI` at startup and exits immediately if it is missing. Atlas must also allow inbound connections from your development or deployment environment.

### 4. Run locally

Run both services together from the repository root:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

The API runs on `http://localhost:5000` and the app runs on `http://localhost:5173`.

## Scripts

- `npm run dev` - start backend and frontend concurrently
- `npm run build` - build the frontend for production
- `npm start` - start the backend API
- `npm test` - run backend Node tests and frontend linting
- `npm run install:all` - install backend and frontend dependencies

## Verification Checklist

After configuring real environment variables, verify the application with these commands and flows:

```bash
npm run test
npm run build
npm run dev
```

Manual verification steps:

1. Register a user and confirm a JWT is stored client-side.
2. Log out and log back in.
3. Refresh a protected dashboard route and confirm the session persists.
4. Create, read, update, toggle, and delete tasks.
5. Delete completed tasks in bulk.
6. Search by task title and description.
7. Filter all, pending, and completed tasks.
8. Sort by newest, oldest, priority, and due date.
9. Confirm statistics update for total, completed, pending, and overdue tasks.
10. Confirm the UI works at mobile, tablet, and desktop widths.
11. Confirm authenticated API calls cannot read or mutate another user's tasks.

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks

All task endpoints require `Authorization: Bearer <token>`.

- `GET /api/tasks?status=all&search=text&sort=newest`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/toggle`
- `DELETE /api/tasks/:id`
- `DELETE /api/tasks/completed`
- `GET /api/tasks/stats`

## Deployment

### Backend on Render

1. Create a new Render Web Service from this repository.
2. Set root directory to `backend`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Add `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, and `NODE_ENV=production`.

### Frontend on Vercel

1. Create a Vercel project from this repository.
2. Set root directory to `frontend`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add `VITE_API_URL=https://your-render-service.onrender.com/api`.
