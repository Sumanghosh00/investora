import { useEffect } from "react";

export default function Toast({ show, message, type = "info", duration = 3000, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  let bgClass = "bg-info";
  if (type === "success") bgClass = "bg-success";
  if (type === "error") bgClass = "bg-danger";
  if (type === "warning") bgClass = "bg-warning";

  return (
    <div
      className={`toast show align-items-center text-white ${bgClass}`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      style={{ position: "fixed", top: "1rem", right: "1rem", minWidth: "250px", zIndex: 1055 }}
    >
      <div className="d-flex">
        <div className="toast-body">{message}</div>
        <button
          type="button"
          className="btn-close btn-close-white me-2 m-auto"
          data-bs-dismiss="toast"
          aria-label="Close"
          onClick={onClose}
        ></button>
      </div>
    </div>
  );
}
