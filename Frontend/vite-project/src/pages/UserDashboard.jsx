import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/auth/user")
      .then((res) => setTasks(res.data.tasks || []))
      .catch(() => setError("Failed to load tasks"));
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    try {
      const res = await api.post("/auth/tasks", { title });
      setTasks((prev) => [res.data.task, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not add task");
    }
  }

  async function handleToggle(id) {
    try {
      const res = await api.patch(`/auth/tasks/${id}`);
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? res.data.task : t))
      );
    } catch {
      setError("Could not update task");
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/auth/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError("Could not delete task");
    }
  }

  const doneCount = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="container">
      <div className="card">
        <h2>User Dashboard</h2>
        <p className="subtitle">Welcome, {user?.name}</p>

        {error && <p className="error-msg">{error}</p>}

        <div className="stats-row">
          <div className="stat-box">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-box">
            <span>Pending</span>
            <strong>{tasks.length - doneCount}</strong>
          </div>
          <div className="stat-box">
            <span>Completed</span>
            <strong>{doneCount}</strong>
          </div>
        </div>

        <form onSubmit={handleAddTask} className="inline-form">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit" className="btn btn-sm">
            Add
          </button>
        </form>

        <div className="list">
          {tasks.length === 0 ? (
            <p className="empty-text">No tasks yet. Add one above.</p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} className="list-item">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={task.status === "done"}
                    onChange={() => handleToggle(task._id)}
                  />
                  <span className={task.status === "done" ? "done-text" : ""}>
                    {task.title}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => handleDelete(task._id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <div className="actions" style={{ marginTop: "20px" }}>
          {(user?.role === "manager" || user?.role === "admin") && (
            <Link to="/manager" className="btn-outline">
              Manager Dashboard
            </Link>
          )}
          {user?.role === "admin" && (
            <Link to="/admin" className="btn-outline">
              Admin Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
