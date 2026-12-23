
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskId = document.getElementById("taskId");

// Show current date
document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Open form
document.getElementById("openForm").addEventListener("click", () => {
    taskForm.classList.add("show");
    taskTitle.focus();
});

// Close form
document.getElementById("cancelForm").addEventListener("click", () => {
    resetForm();
});

// Reset form
function resetForm() {
    taskForm.classList.remove("show");
    taskTitle.value = "";
    taskDescription.value = "";
    taskId.value = "";
    document.getElementById("saveTask").textContent = "Save Task";
}

// Load tasks from API
async function loadTasks() {
    taskList.innerHTML = '<p class="loading">Loading tasks...</p>';

    try {
        const response = await fetch("/api/tasks");

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);
        updateStats(tasks);

    } catch (error) {
        taskList.innerHTML = `
            <div class="empty-state">
                <p>Unable to load tasks.</p>
                <button onclick="loadTasks()">Try Again</button>
            </div>
        `;
    }
}

// Display tasks
function displayTasks(tasks) {
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No tasks yet</h3>
                <p>Add your first task to get started.</p>
            </div>
        `;
        return;
    }

    taskList.innerHTML = tasks.map(task => `
        <div class="task-card ${task.completed ? "completed" : ""}">
            <div class="task-info">
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.description || "No description")}</p>
            </div>

            <div class="task-actions">
                <button onclick="toggleTask(${task.id}, '${encodeURIComponent(task.title)}', '${encodeURIComponent(task.description || "")}', ${task.completed})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="editTask(${task.id}, '${encodeURIComponent(task.title)}', '${encodeURIComponent(task.description || "")}', ${task.completed})">
                    Edit
                </button>

                <button class="delete-button" onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join("");
}

// Escape HTML to prevent injected markup
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Update statistics
function updateStats(tasks) {
    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent =
        tasks.length - completed;
}

// Add or update task
document.getElementById("saveTask").addEventListener("click", async () => {
    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const id = taskId.value;

    if (!title) {
        alert("Please enter a task title.");
        taskTitle.focus();
        return;
    }

    const existingButton = document.getElementById("saveTask");
    existingButton.disabled = true;

    try {
        const response = await fetch(
            id ? `/api/tasks/${id}` : "/api/tasks",
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    description,
                    completed: 0
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to save task");
        }

        resetForm();
        await loadTasks();

    } catch (error) {
        alert(error.message);
    } finally {
        existingButton.disabled = false;
    }
});

// Edit task
function editTask(id, title, description, completed) {
    taskId.value = id;
    taskTitle.value = decodeURIComponent(title);
    taskDescription.value = decodeURIComponent(description);

    taskForm.classList.add("show");
    document.getElementById("saveTask").textContent = "Update Task";
}

// Complete or undo task
async function toggleTask(id, title, description, completed) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: decodeURIComponent(title),
                description: decodeURIComponent(description),
                completed: completed ? 0 : 1
            })
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        await loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        await loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Initial load
loadTasks();
