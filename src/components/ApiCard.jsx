import { useState } from "react";

export default function ApiCard({ tagClass, tag, title, desc, access, locked, onTest, result }) {
  const [loading, setLoading] = useState(false);

  const tagStyles = {
    public: { background: "#eef2ff", color: "#3730a3", border: "1px solid #c7d2fe" },
    user:   { background: "#e6f4ea", color: "#2d7a3a", border: "1px solid #b7dfbe" },
    admin:  { background: "#fdecea", color: "#c0392b", border: "1px solid #f5c6c2" },
  };

  const handleClick = async () => {
    if (locked || loading) return;
    setLoading(true);
    await onTest();
    setLoading(false);
  };

  return (
    <div
      className={`card h-100 border ${!locked ? "card-hover" : ""}`}
      style={{ borderRadius: "6px", cursor: locked ? "not-allowed" : "pointer", opacity: locked ? 0.55 : 1 }}
      onClick={handleClick}
    >
      <div className="card-body p-3 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge" style={{ ...tagStyles[tagClass], fontSize: "10px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.5px", padding: "3px 8px" }}>
            {tag}
          </span>
          {locked && <span style={{ fontSize: "14px" }}>🔒</span>}
        </div>

        <div className="fw-bold mb-2" style={{ fontSize: "15px" }}>{title}</div>

        <p className="text-muted mb-1" style={{ fontSize: "13px", lineHeight: "1.5" }}>{desc}</p>
        <p className="mb-3" style={{ fontSize: "11px", color: "#999", fontStyle: "italic" }}>{access}</p>

        {!result && !loading && (
          <div className="mt-auto pt-2 border-top" style={{ fontSize: "12px", color: "#999" }}>
            {locked ? "You don't have permission to access this." : "Click to test this endpoint →"}
          </div>
        )}

        {loading && (
          <div className="mt-auto pt-2 border-top d-flex align-items-center gap-2" style={{ fontSize: "12px", color: "#666" }}>
            <span className="spinner-border spinner-border-sm text-secondary" /> Calling API...
          </div>
        )}

        {result && (
          <div className="mt-auto pt-2 border-top">
            <div className="fw-bold mb-1" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px", color: result.ok ? "#2d7a3a" : "#c0392b" }}>
              {result.ok ? "✓ Success" : "✗ Access Denied"}
            </div>
            <div style={{ fontSize: "13px", color: result.ok ? "#2d7a3a" : "#c0392b", wordBreak: "break-word" }}>
              {result.message}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}