# Task Manager

A full-stack web app to add, edit, complete and delete tasks. Data is stored in MongoDB and persists after refresh.

**Live app:** https://task-manager-mocha-mu-43.vercel.app
**Backend API:** https://YOUR-RENDER-URL.onrender.com/api/tasks

> The backend runs on a free Render plan, so the first load may take up to a minute.

## Tech Stack

- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Deployment:** Vercel (frontend), Render (backend)

## Features

- Add a task with title and description
- View all tasks
- Edit a task
- Mark a task as completed
- Delete a task
- Input validation, loading and error messages
- Responsive layout

## API Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Add a task |
| PUT | `/api/tasks/:id` | Edit or complete a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Run Locally

**Backend**

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api/tasks
```

## Project Structure

```
task-manager/
  backend/   (models, routes, server.js)
  frontend/  (components, services, App.jsx)
```