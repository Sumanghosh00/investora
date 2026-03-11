import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import Toast from "../components/Toast";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });
  const navigate = useNavigate();
  const { setAuthData } = useAuth();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (!agree) {
      setError("You must agree to the terms");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const data = await register(name, email, password, role, mobileNumber, companyName, jobRole);
      // Update auth context with user data
      setAuthData(data, data.token);
      setRegistrationSuccess(true);
      setToast({ show: true, message: "Registration Successful", type: "success" });
      // Redirect after showing success message briefly
      setTimeout(() => {
        navigate(data.role === "investor" ? "/investor-onboarding" : "/startup-onboarding", { replace: true });
      }, 1000);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
      setLoading(false);
    } finally {
      // keep spinner while showing success screen if success
      if (!registrationSuccess) setLoading(false);
    }
  };

  const isDisabled =
    !name || !email || !password || !confirmPassword || !role || !agree || !mobileNumber || !jobRole || loading;

  if (registrationSuccess) {
    return (
      <>
        <Toast
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(prev => ({...prev, show:false}))}
        />
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="text-center">
                <div className="spinner-border text-success mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <h3 className="text-success mb-2">Registration Successful!</h3>
                <p className="text-muted">Redirecting to onboarding...</p>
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
              <Logo size="large" showText={true} textColor="white" />
            </div>
            <h2 className="mb-4 text-center" style={{ color: "#ffffff" }}>Create Your Account</h2>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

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
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="mobileNumber" className="form-label">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    className="form-control"
                    placeholder="Enter mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="companyName" className="form-label">
                    {role === "startup" ? "Company/Startup Name" : "Company Name / Organization"}
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    className="form-control"
                    placeholder="Enter company or organization name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="jobRole" className="form-label">
                    Job Title / Role
                  </label>
                  <input
                    type="text"
                    id="jobRole"
                    className="form-control"
                    placeholder="e.g., Portfolio Manager, Founder, CEO, CFO"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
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
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    className="form-control"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="role" className="form-label">
                    Select role
                  </label>
                  <select
                    id="role"
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="" disabled>
                      -- choose one --
                    </option>
                    <option value="investor">Investor</option>
                    <option value="startup">Startup Owner</option>
                  </select>
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="agree"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="agree">
                    I agree to the terms and conditions
                  </label>
                </div>

                <button
                  className="btn btn-success w-100"
                  onClick={handleRegister}
                  disabled={isDisabled}
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;