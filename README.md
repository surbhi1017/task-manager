MERN Task Manager
- Project Description

This project is a task management application built using the MERN stack. Users can create an account, log in securely and manage their own tasks. The application allows users to create, update, delete, search, filter and sort tasks. MongoDB Atlas is used to store the data and JWT is used for authentication.

- Tech Stack

-Frontend

React
Vite
Tailwind CSS
Axios

-Backend

Node.js
Express.js
MongoDB Atlas
Mongoose
JWT
bcrypt

-Other Tools

Git
GitHub
Render
Vercel
-Project Structure

task-manager

backend

frontend

package.json

README.md

- Setup Instructions

Clone the repository using the repository URL.

Open the project folder.

Install all the required packages.

Run

npm install

Then run

npm run install:all

Inside the backend folder, create a file named .env and add the following values.

NODE_ENV=development

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

Inside the frontend folder, create another .env file and add

VITE_API_URL=http://localhost:5000/api

Start the project by running

npm run dev

The frontend runs on

http://localhost:5173

The backend runs on

http://localhost:5000

API Documentation

Authentication

POST /api/auth/register

Registers a new user.

POST /api/auth/login

Logs in an existing user.

GET /api/auth/me

Returns the logged in user details.

Task APIs

GET /api/tasks

Returns all tasks.

POST /api/tasks

Creates a new task.

GET /api/tasks/:id

Returns a single task.

PUT /api/tasks/:id

Updates a task.

PATCH /api/tasks/:id/toggle

Marks a task as completed or pending.

DELETE /api/tasks/:id

Deletes a task.

DELETE /api/tasks/completed

Deletes all completed tasks.

GET /api/tasks/stats

Returns task statistics.

- Features
User registration
User login
JWT authentication
Password encryption using bcrypt
Create tasks
Update tasks
Delete tasks
Mark tasks as completed
Search tasks
Filter tasks
Sort tasks
Dashboard showing task statistics
Responsive user interface
Deployment

Backend is deployed on Render.

Frontend is deployed on Vercel.

MongoDB Atlas is used as the database.

-Author

Nekkalapudi Surbhi
