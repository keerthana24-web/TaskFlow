# TaskFlow – MERN Task Management System

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize daily tasks, track progress, set priorities, and manage deadlines through a simple dashboard.

## Features

- Create, view, update, and delete tasks.
- Set task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Set due dates for tasks.
- Search and filter tasks.
- Dashboard statistics for task tracking.
- Responsive user interface.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| API Communication | Axios |
| ODM | Mongoose |

## Project Structure

```text
TaskFlow/
├── client/
│   └── src/
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/keerthana24-web/TaskFlow.git
cd TaskFlow
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL displayed in your terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Database Schema

Each task contains:

- `title` – Task title (required)
- `description` – Task description
- `priority` – Low, Medium, or High
- `status` – Pending, In Progress, or Completed
- `dueDate` – Task deadline
- `createdAt` and `updatedAt` – Automatically managed timestamps
## Application Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png.png)

### Create Task
![Create Task](screenshots/create task.png.png)

### Task List
![Task List](screenshots/task list.png.png)

### Search and Filters
![Search and Filters](screenshots/task filter.png.png)

## Architecture

TaskFlow follows a three-layer MERN architecture:

1. **Frontend:** React provides the dashboard and communicates with backend APIs using Axios.
2. **Backend:** Express handles HTTP requests and routes them to controller functions.
3. **Database:** Mongoose models interact with MongoDB Atlas to store and retrieve tasks.

## Testing

The following manual API checks were performed:

- Retrieve tasks using GET.
- Create a task using POST.
- Verify that created tasks are returned by GET.

Further testing of update, delete, validation, and error scenarios is part of the remaining testing work.

## Code0 AI-Assisted Development

Code0 was used as an AI-assisted development tool during the project.

Documented activities:

1. **Architecture and Security Review:** Used Code0 to review the MERN architecture, CRUD implementation, database schema, error handling, and potential security issues.
2. **CORS Security Improvement:** Used Code0 to restrict backend cross-origin requests to the local React development origin (`http://localhost:5173`). The change was syntax-checked.

Additional Code0 activities and their outcomes will be documented as they are completed.

## Known Limitations

- Authentication and user-specific task ownership are not implemented.
- The backend currently uses a local development CORS origin.
- The frontend API URL is configured for local development.
- Automated test coverage is not yet implemented.

## Future Improvements

- Add user authentication and authorization.
- Add automated backend and frontend tests.
- Improve input validation and error handling.
- Add pagination and advanced filtering.
- Support production deployment.

## Author

**Keerthana M**

GitHub: https://github.com/keerthana24-web
