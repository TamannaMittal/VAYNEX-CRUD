
const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// GET - Fetch all tasks
app.get("/api/tasks", (req, res) => {
    const tasks = db.prepare("SELECT * FROM tasks ORDER BY id DESC").all();
    res.json(tasks);
});

// POST - Add a new task
app.post("/api/tasks", (req, res) => {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ error: "Task title is required" });
    }

    const result = db.prepare(
        "INSERT INTO tasks (title, description) VALUES (?, ?)"
    ).run(title.trim(), description || "");

    res.status(201).json({
        message: "Task created successfully",
        id: result.lastInsertRowid
    });
});

// PUT - Update a task
app.put("/api/tasks/:id", (req, res) => {
    const { title, description, completed } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ error: "Task title is required" });
    }

    const result = db.prepare(
        "UPDATE tasks SET title = ?, description = ?, completed = ? WHERE id = ?"
    ).run(
        title.trim(),
        description || "",
        completed ? 1 : 0,
        req.params.id
    );

    if (result.changes === 0) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
});

// DELETE - Delete a task
app.delete("/api/tasks/:id", (req, res) => {
    const result = db.prepare(
        "DELETE FROM tasks WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`VAYNEX CRUD running at http://localhost:${PORT}`);
});
