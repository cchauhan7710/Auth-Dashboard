import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (!user) return null;

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="nav-brand">
          AuthApp
        </Link>

        <nav className="nav-links">
          <Link
            to="/dashboard"
            className={pathname === "/dashboard" ? "active" : ""}
          >
            Dashboard
          </Link>
          {(user.role === "manager" || user.role === "admin") && (
            <Link
              to="/manager"
              className={pathname === "/manager" ? "active" : ""}
            >
              Manager
            </Link>
          )}
          {user.role === "admin" && (
            <Link to="/admin" className={pathname === "/admin" ? "active" : ""}>
              Admin
            </Link>
          )}
        </nav>

        <div className="nav-user">
          <span>{user.name}</span>
          <span className={`role-badge role-${user.role}`}>{user.role}</span>
          <button type="button" onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
