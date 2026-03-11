import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import Toast from "../components/Toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });
  const navigate = useNavigate();
  const { user: loggedInUser, setAuthData } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (loggedInUser) {
      navigate(loggedInUser.role === "investor" ? "/investor" : "/startup", { replace: true });
    }
  }, [loggedInUser, navigate]);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      
      // Update auth context with user data and token
      setAuthData(data, data.token);
      
      setLoginSuccess(true);
      
      // Redirect after a brief delay
      setTimeout(() => {
        navigate(data.role === "investor" ? "/investor" : "/startup", { replace: true });
      }, 800);
    } catch (err) {
      const msg = err.message || "Login failed. Please try again.";
      setError(msg);
      setToast({ show: true, message: `Login Failed: ${msg}`, type: "error" });
      setLoading(false);
    }
  };

  if (loginSuccess) {
    return (
      <>
        <Toast
          show={true}
          message="Login Successful"
          type="success"
          onClose={() => setToast(prev => ({...prev, show:false}))}
        />
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="text-center">
                <div className="spinner-border text-success mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <h3 className="text-success mb-2">Login Successful! ✓</h3>
                <p className="text-muted">Redirecting to your dashboard...</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div style={{ backgroundColor: "#000000", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({...prev, show:false}))}
      />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="text-center mb-4">
              <Logo size="large" showText={true} />
            </div>
            <h2 className="mb-4 text-center" style={{ color: "#ffffff" }}>Welcome Back</h2>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="role" className="form-label">
                    Login as (your role)
                  </label>
                  <select
                    id="role"
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    disabled={loading}
                  >
                    <option value="">-- Select your role --</option>
                    <option value="investor">👨‍💼 Investor</option>
                    <option value="startup">🚀 Startup Owner</option>
                  </select>
                  <p className="text-muted">Note: Your role will be auto-detected based on your registered account</p>
                </div>

                <button
                  className="btn btn-primary w-100"
                  onClick={handleLogin}
                  disabled={!email || !password || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;