
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      alert("Unable to load tasks. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    try {
      if (editingId) {
        await updateTask(editingId, form);
      } else {
        await createTask(form);
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: "",
      });

      setEditingId(null);
      fetchTasks();
    } catch (error) {
      alert("Unable to save task.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);

    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? task.dueDate.slice(0, 10)
        : "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      alert("Unable to delete task.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" || task.status === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="app">
      <header className="navbar">
        <h1>TaskFlow</h1>
        <span>Organize your work. Achieve more.</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>My Dashboard</h2>
          <p>Manage all your tasks in one place.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </section>

        <section className="task-form-section">
          <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Task title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <textarea
              placeholder="Task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <div className="form-row">
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <input
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
              />
            </div>

            <button type="submit">
              {editingId ? "Update Task" : "Add Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    title: "",
                    description: "",
                    priority: "Medium",
                    status: "Pending",
                    dueDate: "",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="task-section">
          <div className="task-heading">
            <h2>My Tasks</h2>

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Pending", "In Progress", "Completed"].map(
              (status) => (
                <button
                  key={status}
                  className={filter === status ? "active" : ""}
                  onClick={() => setFilter(status)}
                >
                  {status}
                </button>
              )
            )}
          </div>

          {loading ? (
            <p>Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">No tasks found. Add your first task!</p>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <div className="task-card" key={task._id}>
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <small>
                      Priority: {task.priority} | Status: {task.status}
                    </small>
                    {task.dueDate && (
                      <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                    )}
                  </div>

                  <div className="task-actions">
                    <button onClick={() => handleEdit(task)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
