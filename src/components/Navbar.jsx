import { useAuth } from "../context/AuthContext";

export default function Navbar({ onLogout }) {
  const { user } = useAuth();

  return (
    <nav className="navbar navbar-light bg-white border-bottom px-4" style={{ height: "56px" }}>
      <span className="navbar-brand fw-bold mb-0">BotMakers System</span>
      {user && (
        <div className="d-flex align-items-center gap-3">
          <span className={`badge ${user.roles === "ADMIN" ? "text-danger border-danger" : "text-success border-success"}`}
            style={{ fontSize: "11px", border: "1px solid", padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {user.roles}
          </span>
          <button className="btn btn-outline-danger btn-sm" onClick={onLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}