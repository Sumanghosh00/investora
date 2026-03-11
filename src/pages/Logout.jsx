import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Logout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear auth and redirect to login
    logout();
    // small delay so user sees the message briefly
    const t = setTimeout(() => navigate("/login", { replace: true }), 600);
    return () => clearTimeout(t);
  }, [logout, navigate]);

  return (
    <div className="container py-5">
      <div className="text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Logging out...</span>
        </div>
        <h3 className="mt-4">Signing you out...</h3>
        <p className="text-muted">You will be redirected to the login page shortly.</p>
      </div>
    </div>
  );
}

export default Logout;
