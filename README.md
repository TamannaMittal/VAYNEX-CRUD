# VAYNEX CRUD – Task Management App

A full-stack task management application built using Node.js, Express.js, SQLite, HTML, CSS, and JavaScript. This application allows users to create, view, update, delete, and manage tasks with persistent database storage.

## Features

- Create new tasks
- View all existing tasks
- Update task titles and descriptions
- Delete tasks
- Mark tasks as completed
- Undo completed tasks
- Dashboard with task statistics
- Input validation before storing data
- SQLite database integration
- Persistent data storage after server restart
- Responsive user interface
- RESTful API architecture

## Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript

**Backend:**
- Node.js
- Express.js

**Database:**
- SQLite
- better-sqlite3

**Tools:**
- Visual Studio Code
- Git
- GitHub
- npm

## Project Structure

```text
VAYNEX-CRUD/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── database.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── vaynex.db (generated automatically)
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/TamannaMittal/VAYNEX-CRUD.git
```

### 2. Navigate to the Project Folder

```bash
cd VAYNEX-CRUD
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npm start
```

### 5. Open in Browser

Visit:

http://localhost:3000

## Database Schema

The application uses an SQLite database named `vaynex.db`.

The database contains a `tasks` table with the following structure:

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key with auto-increment |
| title | TEXT | Task title (required) |
| description | TEXT | Task description |
| completed | INTEGER | Task completion status |
| created_at | DATETIME | Task creation timestamp |

The database and table are automatically created when the application starts.

## API Endpoints

The backend provides the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Input Validation

- Task title is required.
- Empty task titles are rejected.
- Input is validated on the frontend and backend.
- Parameterized SQL queries are used for database operations.

## Data Persistence

All task records are stored in the SQLite database.

Task data remains available even after the server is stopped and restarted.

## How to Use

1. Open the application in your browser.
2. Click **Add New Task**.
3. Enter a task title and description.
4. Click **Save Task**.
5. Use **Complete** to mark a task as completed.
6. Use **Edit** to update task details.
7. Use **Delete** to remove a task.

## Learning Outcomes

Through this project, I practised:

- Building RESTful APIs using Express.js.
- Connecting a backend application to SQLite.
- Designing and implementing a database schema.
- Performing CRUD operations.
- Connecting frontend interfaces with backend APIs.
- Validating user input.
- Managing persistent database records.
- Using Git and GitHub for version control.

## Author

Created as part of the UpStartInterns internship program.