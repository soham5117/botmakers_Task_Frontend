import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/api";
import Alert from "../components/Alert";

export default function RegisterPage({ onSwitch }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", roles: "USER" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(""); setSuccess("");
    if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    try {
      await apiFetch("/api/user/register", { method: "POST", body: JSON.stringify(form) });
      setSuccess("Registered! Logging you in...");
      const data = await apiFetch("/api/user/login", { method: "POST", body: JSON.stringify({ email: form.email, password: form.password }) });
      login(data.token, data.user);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "calc(100vh - 56px)", background: "#f5f5f5" }}>
      <div className="card border" style={{ width: "360px", borderRadius: "6px" }}>
        <div className="card-body p-4">
          <h5 className="fw-bold mb-1">Register</h5>
          <p className="text-muted mb-4" style={{ fontSize: "13px" }}>Create a new account</p>

          <Alert type="error" message={error} />
          <Alert type="success" message={success} />

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Name</label>
            <input className="form-control form-control-sm" placeholder="John Doe"
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Email</label>
            <input className="form-control form-control-sm" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Password</label>
            <input className="form-control form-control-sm" type="password" placeholder="Min. 6 characters"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Role</label>
            <select className="form-select form-select-sm" value={form.roles} onChange={e => setForm({ ...form, roles: e.target.value })}>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <button className="btn btn-dark w-100" onClick={handleSubmit} disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm" /> : "Create Account"}
          </button>

          <p className="text-center mt-3 mb-0 text-muted" style={{ fontSize: "13px" }}>
            Already registered?{" "}
            <span className="text-dark fw-bold text-decoration-underline" style={{ cursor: "pointer" }} onClick={onSwitch}>
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}