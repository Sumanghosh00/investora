import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login as loginAPI } from '../services/api';

// Login Page
function Login() {
  const navigate = useNavigate();
  const { setAuthData } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    // Simple validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!formData.role) newErrors.role = 'Please select your role';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      // Call backend login API
      const response = await loginAPI(formData.email, formData.password);
      
      // Debug: log the response
      console.log('Login response:', response);
      
      // Handle response - check for different response formats
      const userData = response.user || response;
      const token = response.token;
      
      // Validate required fields
      if (!userData || !token) {
        throw new Error('Invalid response from server');
      }
      
      // Ensure role exists
      if (!userData.role) {
        throw new Error('User role not found in response');
      }
      
      // Store auth data
      setAuthData(userData, token);
      
      // Redirect to appropriate dashboard
      if (userData.role === 'investor') {
        navigate('/investor');
      } else if (userData.role === 'startup') {
        navigate('/startup');
      } else {
        navigate('/');
      }
    } catch (error) {
      // Handle API errors
      setErrors({ 
        submit: error.message || 'Login failed. Please check your credentials.' 
      });
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black min-vh-100 d-flex align-items-center">
      <div className="container-fluid">
        <div className="row min-vh-100">
          {/* Left Branding Panel - Hidden on mobile */}
          <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center bg-dark">
            <div className="text-center text-white p-5">
              <h1 className="display-4 fw-bold mb-3 text-success">Investora</h1>
              <p className="lead mb-4">Connecting Startups with Smart Investors</p>
              <div className="mb-4">
                <p className="mb-2"><i className="bi bi-shield-check text-success me-2"></i>Verified Users</p>
                <p className="mb-2"><i className="bi bi-lock text-success me-2"></i>Secure Communication</p>
                <p className="mb-0"><i className="bi bi-search text-success me-2"></i>Smart Startup Discovery</p>
              </div>
            </div>
          </div>

          {/* Right Login Form */}
          <div className="col-lg-6 col-12 d-flex align-items-center justify-content-center p-4">
            <div className="w-100" style={{ maxWidth: '400px' }}>
              {/* Mobile Branding */}
              <div className="text-center d-lg-none mb-4">
                <h2 className="text-success fw-bold mb-2">Investora</h2>
                <p className="text-white-50 small">Connecting Startups with Smart Investors</p>
              </div>

              {/* Login Card */}
              <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
                <div className="card-body p-5">
                  {/* Header */}
                  <div className="text-center mb-4">
                    <h2 className="fw-bold mb-2">Welcome Back</h2>
                    <p className="text-white-50 mb-0">Login to your Investora account</p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit}>
                    {/* Submit Error */}
                    {errors.submit && (
                      <div className="alert alert-danger border-0 rounded-3 mb-3">
                        <i className="bi bi-exclamation-triangle me-2"></i>
                        {errors.submit}
                      </div>
                    )}

                    {/* Email */}
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label text-white-50 fw-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control bg-secondary border-0 text-white rounded-3"
                        placeholder="you@example.com"
                        required
                      />
                      {errors.email && (
                        <div className="text-danger small mt-1">{errors.email}</div>
                      )}
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label text-white-50 fw-semibold">
                        Password
                      </label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control bg-secondary border-0 text-white rounded-3"
                        placeholder="••••••••"
                        required
                      />
                      {errors.password && (
                        <div className="text-danger small mt-1">{errors.password}</div>
                      )}
                    </div>

                    {/* Role Selector */}
                    <div className="mb-3">
                      <label htmlFor="role" className="form-label text-white-50 fw-semibold">
                        I am a
                      </label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="form-select bg-secondary border-0 text-white rounded-3"
                        required
                      >
                        <option value="" className="bg-dark text-white-50">Select your role</option>
                        <option value="investor" className="bg-dark text-white">Investor</option>
                        <option value="startup" className="bg-dark text-white">Startup Owner</option>
                      </select>
                      {errors.role && (
                        <div className="text-danger small mt-1">{errors.role}</div>
                      )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          id="rememberMe"
                          name="rememberMe"
                          checked={formData.rememberMe}
                          onChange={handleChange}
                          className="form-check-input bg-secondary border-0"
                        />
                        <label htmlFor="rememberMe" className="form-check-label text-white-50 small">
                          Remember me
                        </label>
                      </div>
                      <Link to="/forgot-password" className="text-success text-decoration-none small fw-semibold">
                        Forgot password?
                      </Link>
                    </div>

                    {/* Login Button */}
                    <button
                      type="submit"
                      className="btn btn-success w-100 rounded-3 py-2 fw-semibold mb-3"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Signing in...
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </button>
                  </form>

                  {/* Register Link */}
                  <div className="text-center">
                    <span className="text-white-50 small">Don't have an account? </span>
                    <Link to="/register" className="text-success text-decoration-none fw-semibold">
                      Sign up now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Demo Info */}
              <div className="mt-4 p-3 bg-secondary rounded-3 border border-success">
                <p className="text-white-50 small fw-semibold mb-2">Demo Credentials:</p>
                <p className="text-white small mb-1">
                  Email: <code className="bg-dark px-2 py-1 rounded text-success">investor@demo.com</code>
                </p>
                <p className="text-white small mb-0">
                  Password: <code className="bg-dark px-2 py-1 rounded text-success">demo123</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;