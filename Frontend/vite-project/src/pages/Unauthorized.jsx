import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="auth-page">
      <div className="card auth-card">
        <h2>Access Denied</h2>
        <p className="subtitle">You do not have permission to view this page.</p>
        <Link to="/dashboard" className="btn" style={{ display: "block", textAlign: "center" }}>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
