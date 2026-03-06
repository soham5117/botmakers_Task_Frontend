export default function Alert({ type, message }) {
  if (!message) return null;
  const cls = type === "error" ? "alert-danger" : "alert-success";
  return <div className={`alert ${cls} py-2 px-3`} style={{ fontSize: "13px" }}>{message}</div>;
}