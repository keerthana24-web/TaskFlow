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
├── screenshots/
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

Open another terminal from the TaskFlow root directory:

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

![Create Task](screenshots/create%20task.png.png)

### Task List

![Task List](screenshots/task%20list.png.png)

### Search and Filters

![Search and Filters](screenshots/task%20filter.png.png)

## Architecture

TaskFlow follows a three-layer MERN architecture:

1. **Frontend:** React provides the dashboard and communicates with backend APIs using Axios.
2. **Backend:** Express handles HTTP requests and routes them to controller functions.
3. **Database:** Mongoose models interact with MongoDB Atlas to store and retrieve tasks.

## Testing and Debugging

Manual API testing was performed using PowerShell's `Invoke-RestMethod`.

The following test scenarios were executed:

| Test Scenario | Observed Result |
|---|---|
| Retrieve all tasks (GET) | Successfully retrieved task documents from MongoDB |
| Create a task (POST) | Task created with a generated MongoDB ID |
| Update a task (PUT) | Task status updated successfully |
| Delete a task (DELETE) | Task deleted successfully |
| Create task without title | Required-field validation error returned |
| Create task with invalid priority | Enum validation error returned |
| Update using malformed task ID | Mongoose CastError returned |

The created test task was also retrieved and subsequently deleted to verify database operations.

## Code0 AI-Assisted Development

Code0, a VS Code AI extension, was used during development to support project understanding, security review, and API testing.

### Documented Code0 Activities

**1. Project Architecture and Security Review**

- Used Code0 to review the MERN architecture, CRUD implementation, database schema, error handling, and potential security issues.
- Independently reviewed the findings and identified areas requiring improvement.
- Outcome: Obtained a structured project review and identified security and maintainability improvements.

**2. CORS Security Improvement**

- Used Code0 to restrict backend cross-origin requests to the local React development origin (`http://localhost:5173`).
- Independently checked the modified server code and ran a JavaScript syntax check.
- Outcome: Restricted the development CORS configuration to the frontend origin.

**3. REST API Test-Case Generation**

- Used Code0 to generate a structured API testing checklist covering CRUD operations, missing fields, invalid values, malformed IDs, and database failures.
- Independently executed GET, POST, PUT, DELETE, and selected validation scenarios using PowerShell.
- Compared the observed API responses with the generated test expectations.
- Outcome: Generated a 16-scenario testing checklist and successfully verified the main CRUD workflows and selected validation scenarios.

## Known Limitations

- Authentication and user-specific task ownership are not implemented.
- The backend currently uses a local development CORS origin.
- The frontend API URL is configured for local development.
- Automated test coverage is not yet implemented.
- Invalid MongoDB IDs can expose raw Mongoose error messages.

## Future Improvements

- Add user authentication and authorization.
- Add automated backend and frontend tests.
- Improve input validation and error handling.
- Add pagination and advanced filtering.
- Support production deployment.

## Author

**Keerthana M**

GitHub: https://github.com/keerthana24-web