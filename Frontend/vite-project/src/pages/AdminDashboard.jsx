import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/auth/admin")
      .then((res) => setUsers(res.data.users || []))
      .catch(() => setError("Failed to load admin data"));
  }, []);

  async function handleRoleChange(id, role) {
    setError("");
    try {
      const res = await api.patch(`/auth/admin/users/${id}`, { role });
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? res.data.user : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Could not update role");
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      await api.delete(`/auth/admin/users/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete user");
    }
  }

  const totalManagers = users.filter((u) => u.role === "manager").length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;

  return (
    <div className="container">
      <div className="card">
        <h2>Admin Dashboard</h2>
        <p className="subtitle">Manage registered users and roles</p>

        {error && <p className="error-msg">{error}</p>}

        <div className="stats-row">
          <div className="stat-box">
            <span>Total Accounts</span>
            <strong>{users.length}</strong>
          </div>
          <div className="stat-box">
            <span>Managers</span>
            <strong>{totalManagers}</strong>
          </div>
          <div className="stat-box">
            <span>Admins</span>
            <strong>{totalAdmins}</strong>
          </div>
        </div>

        <h3 className="section-title">All Users</h3>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      disabled={u._id === user?.id}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className="role-select"
                    >
                      <option value="user">user</option>
                      <option value="manager">manager</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    {u._id !== user?.id ? (
                      <button
                        type="button"
                        onClick={() => handleDelete(u._id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    ) : (
                      <span className="muted-sm">You</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="actions" style={{ marginTop: "20px" }}>
          <Link to="/dashboard" className="btn-outline">
            User Dashboard
          </Link>
          <Link to="/manager" className="btn-outline">
            Manager Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
