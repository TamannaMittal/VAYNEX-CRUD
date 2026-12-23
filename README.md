# VAYNEX CRUD – Task Management App

A simple task management application built using Node.js, Express.js, SQLite, HTML, CSS, and JavaScript.

## Features

- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks
- Mark tasks as completed
- Input validation
- SQLite database storage
- Data persistence after server restart

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite (better-sqlite3)

## Installation and Setup

1. Clone the repository:

   ```bash
[   git clone YOUR_GITHUB_REPOSITORY_URL](https://github.com/TamannaMittal/VAYNEX-CRUD.git)
   ```

2. Open the project folder:

   ```bash
   cd VAYNEX-CRUD
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open in your browser:

   http://localhost:3000

## Database Schema

The application uses a SQLite database with a `tasks` table.

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| title | TEXT | Task title |
| description | TEXT | Task description |
| completed | INTEGER | Completion status |
| created_at | DATETIME | Creation timestamp |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Author

Created as part of the UpStartInterns internship program.
