import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/api";
import ApiCard from "../components/ApiCard";

export default function DashboardPage() {
  const { user, token } = useAuth();
  const [results, setResults] = useState({});
  const role = user?.roles;

  const test = async (key, path, needsToken) => {
    try {
      const data = await apiFetch(path, { method: "GET" }, needsToken ? token : null);
      setResults(r => ({ ...r, [key]: { ok: true, message: typeof data === "string" ? data : JSON.stringify(data) } }));
    } catch (e) {
      setResults(r => ({ ...r, [key]: { ok: false, message: e.message } }));
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: "900px" }}>
      <h5 className="fw-bold mb-1">Dashboard</h5>
      <p className="text-muted mb-4" style={{ fontSize: "13px" }}>Click a card to test the role-protected API endpoints.</p>

      {/* User Strip */}
      <div className="card border mb-4" style={{ borderRadius: "6px" }}>
        <div className="card-body py-3 px-4 d-flex align-items-center gap-3">
          <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
            style={{ width: "36px", height: "36px", fontSize: "14px" }}>
            {(user?.name || "U")[0].toUpperCase()}
          </div>
          <div>
            <div className="fw-bold" style={{ fontSize: "14px" }}>{user?.name}</div>
            <div className="text-muted" style={{ fontSize: "12px" }}>{user?.email}</div>
          </div>
          <span className={`ms-auto badge ${role === "ADMIN" ? "text-danger border-danger" : "text-success border-success"}`}
            style={{ fontSize: "11px", border: "1px solid", padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {role}
          </span>
        </div>
      </div>

      {/* Cards */}
      <div className="row g-3">
        <div className="col-4">
          <ApiCard tagClass="public" tag="Public" title="Public Endpoint" endpoint="/api/public"
            desc="No authentication needed. Anyone can access this endpoint freely."
            access="Accessible by: Everyone"
            locked={false} onTest={() => test("public", "/api/public", false)} result={results.public} />
        </div>
        <div className="col-4">
          <ApiCard tagClass="user" tag="User" title="User Endpoint" endpoint="/api/user"
            desc="Protected route that requires a valid JWT token to access."
            access="Accessible by: USER, ADMIN"
            locked={false} onTest={() => test("user", "/api/user", true)} result={results.user} />
        </div>
        <div className="col-4">
          <ApiCard tagClass="admin" tag="Admin" title="Admin Endpoint" endpoint="/api/admin"
            desc="Highly restricted route. Only admin accounts are permitted."
            access="Accessible by: ADMIN only"
            locked={role !== "ADMIN"} onTest={() => test("admin", "/api/admin", true)} result={results.admin} />
        </div>
      </div>
    </div>
  );
}