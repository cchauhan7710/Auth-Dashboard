import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/auth/manager")
      .then((res) => setData(res.data))
      .catch(() => setError("Failed to load manager data"));
  }, []);

  const stats = data?.stats || { teamMembers: 0, totalTasks: 0, pendingTasks: 0 };
  const tasks = data?.tasks || [];

  return (
    <div className="container">
      <div className="card">
        <h2>Manager Dashboard</h2>
        <p className="subtitle">Signed in as {user?.name}</p>

        {error && <p className="error-msg">{error}</p>}

        <div className="stats-row">
          <div className="stat-box">
            <span>Team Members</span>
            <strong>{stats.teamMembers}</strong>
          </div>
          <div className="stat-box">
            <span>Total Tasks</span>
            <strong>{stats.totalTasks}</strong>
          </div>
          <div className="stat-box">
            <span>Pending Tasks</span>
            <strong>{stats.pendingTasks}</strong>
          </div>
        </div>

        <h3 className="section-title">Team Tasks</h3>
        {tasks.length === 0 ? (
          <p className="empty-text">No tasks created by users yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Owner</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.title}</td>
                  <td>{task.user?.name || "Unknown"}</td>
                  <td>
                    <span className={`status-tag status-${task.status}`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="actions" style={{ marginTop: "20px" }}>
          <Link to="/dashboard" className="btn-outline">
            User Dashboard
          </Link>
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
