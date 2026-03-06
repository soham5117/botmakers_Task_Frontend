import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/api";
import Alert from "../components/Alert";

export default function LoginPage({ onSwitch }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    try {
      const data = await apiFetch("/api/user/login", { method: "POST", body: JSON.stringify(form) });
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
          <h5 className="fw-bold mb-1">Sign In</h5>
          <p className="text-muted mb-4" style={{ fontSize: "13px" }}>Enter your credentials to continue</p>

          <Alert type="error" message={error} />

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Email</label>
            <input className="form-control form-control-sm" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.4px" }}>Password</label>
            <input className="form-control form-control-sm" type="password" placeholder="Password"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>

          <button className="btn btn-dark w-100" onClick={handleSubmit} disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm" /> : "Sign In"}
          </button>

          <p className="text-center mt-3 mb-0 text-muted" style={{ fontSize: "13px" }}>
            No account?{" "}
            <span className="text-dark fw-bold text-decoration-underline" style={{ cursor: "pointer" }} onClick={onSwitch}>
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}