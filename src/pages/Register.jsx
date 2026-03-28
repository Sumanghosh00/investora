import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/Toast";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    companyName: "",
    agree: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });
  const navigate = useNavigate();
  const { setAuthData } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleRegister = async () => {
    // Validate all fields
    if (!formData.name.trim()) {
      setError("Please enter your full name");
      return;
    }
    if (!formData.email.trim()) {
      setError("Please enter your email");
      return;
    }
    if (!formData.password) {
      setError("Please enter a password");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    if (!formData.role) {
      setError("Please select your role");
      return;
    }
    if (!formData.agree) {
      setError("You must agree to the terms and conditions");
      return;
    }

    setError("");
    setLoading(true);
    
    try {
      const data = await register(formData.name, formData.email, formData.password, formData.role, "", formData.companyName, "");
      
      // Debug: log the response
      console.log('Register response:', data);
      
      // Handle response - check for different response formats
      const userData = data.user || data;
      const token = data.token;
      
      // Validate required fields
      if (!userData || !token) {
        throw new Error('Invalid response from server');
      }
      
      // Update auth context with user data
      setAuthData(userData, token);
      setRegistrationSuccess(true);
      setToast({ show: true, message: "Registration Successful", type: "success" });
      
      // Redirect after showing success message briefly
      setTimeout(() => {
        const userRole = userData.role || formData.role;
        navigate(userRole === "investor" ? "/investor-onboarding" : "/startup-onboarding", { replace: true });
      }, 1000);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
      setLoading(false);
    } finally {
      // keep spinner while showing success screen if success
      if (!registrationSuccess) setLoading(false);
    }
  };

  const isDisabled = !formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.role || !formData.agree || loading;

  if (registrationSuccess) {
    return (
      <>
        <Toast
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(prev => ({...prev, show:false}))}
        />
        <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center text-white">
            <div className="spinner-border text-success mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <h3 className="text-success mb-2">Registration Successful!</h3>
            <p className="text-white-50">Redirecting to onboarding...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="bg-black min-vh-100 d-flex align-items-center">
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({...prev, show:false}))}
      />
      <div className="container-fluid">
        <div className="row min-vh-100">
          {/* Left Branding Panel - Hidden on mobile */}
          <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center bg-dark">
            <div className="text-center text-white p-5">
              <h1 className="display-4 fw-bold mb-3 text-success">Investora</h1>
              <p className="lead mb-4">Build your future with the right connections</p>
              <div className="mb-4">
                <p className="mb-2"><i className="bi bi-shield-check text-success me-2"></i>Verified Users</p>
                <p className="mb-2"><i className="bi bi-lock text-success me-2"></i>Secure Communication</p>
                <p className="mb-0"><i className="bi bi-search text-success me-2"></i>Smart Startup Discovery</p>
              </div>
            </div>
          </div>

          {/* Right Register Form */}
          <div className="col-lg-6 col-12 d-flex align-items-center justify-content-center p-4">
            <div className="w-100" style={{ maxWidth: '400px' }}>
              {/* Mobile Branding */}
              <div className="text-center d-lg-none mb-4">
                <h2 className="text-success fw-bold mb-2">Investora</h2>
                <p className="text-white-50 small">Build your future with the right connections</p>
              </div>

              {/* Register Card */}
              <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
                <div className="card-body p-5">
                  {/* Header */}
                  <div className="text-center mb-4">
                    <h2 className="fw-bold mb-2">Create Your Account</h2>
                    <p className="text-white-50 mb-0">Join Investora as a founder or investor</p>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="alert alert-danger border-0 rounded-3 mb-3">
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {error}
                    </div>
                  )}

                  {/* Form */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label text-white-50 fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control bg-secondary border-0 text-white rounded-3"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label text-white-50 fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control bg-secondary border-0 text-white rounded-3"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label text-white-50 fw-semibold">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className="form-control bg-secondary border-0 text-white rounded-3"
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label text-white-50 fw-semibold">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      className="form-control bg-secondary border-0 text-white rounded-3"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="role" className="form-label text-white-50 fw-semibold">
                      I am a
                    </label>
                    <select
                      id="role"
                      name="role"
                      className="form-select bg-secondary border-0 text-white rounded-3"
                      value={formData.role}
                      onChange={handleChange}
                      required
                    >
                      <option value="" className="bg-dark text-white-50">Select your role</option>
                      <option value="investor" className="bg-dark text-white">Investor</option>
                      <option value="startup" className="bg-dark text-white">Startup Owner</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="companyName" className="form-label text-white-50 fw-semibold">
                      {formData.role === "startup" ? "Startup Name" : "Company/Organization Name"} <small className="text-white-50">(Optional)</small>
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      className="form-control bg-secondary border-0 text-white rounded-3"
                      placeholder={formData.role === "startup" ? "Enter your startup name" : "Enter your company or organization name"}
                      value={formData.companyName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input bg-secondary border-0"
                        type="checkbox"
                        id="agree"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        required
                      />
                      <label className="form-check-label text-white-50 small" htmlFor="agree">
                        I agree to the <Link to="/terms" className="text-success text-decoration-none">Terms and Conditions</Link>
                      </label>
                    </div>
                  </div>

                  <button
                    className="btn btn-success w-100 rounded-3 py-2 fw-semibold mb-3"
                    onClick={handleRegister}
                    disabled={isDisabled}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>

                  {/* Login Link */}
                  <div className="text-center">
                    <span className="text-white-50 small">Already have an account? </span>
                    <Link to="/login" className="text-success text-decoration-none fw-semibold">
                      Sign in here
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;