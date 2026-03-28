import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import NotificationBell from "./NotificationBell";
import { useState } from "react";

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const isActive = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <div className="container-fluid px-4">
        <Link to="/" className="navbar-brand fw-bold" style={{ fontSize: "1.5rem" }}>
          <Logo size="small" showText={true} textColor="white" />
        </Link>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link to="/" className={isActive("/")}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/calculator" className={isActive("/calculator")}>
                Calculator
              </Link>
            </li>
            {user && user.role === "investor" && (
              <li className="nav-item">
                <Link to="/schedule-meeting" className={isActive("/schedule-meeting")}>
                  📅 Schedule Meeting
                </Link>
              </li>
            )}
            {user && user.role === "startup" && (
              <li className="nav-item">
                <Link to="/incoming-meetings" className={isActive("/incoming-meetings")}>
                  📥 Meeting Requests
                </Link>
              </li>
            )}
            {user && user.role === "startup" && (
              <li className="nav-item">
                <Link to="/chat" className={isActive("/chat")}>Chat</Link>
              </li>
            )}

            {/* More dropdown - hamburger icon */}
            <li className="nav-item dropdown ms-2 me-2">
              <a
                className="nav-link"
                href="#"
                id="moreDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                <svg width="22" height="16" viewBox="0 0 22 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect y="1" width="22" height="2" rx="1" fill="white" />
                  <rect y="7" width="22" height="2" rx="1" fill="white" />
                  <rect y="13" width="22" height="2" rx="1" fill="white" />
                </svg>
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="moreDropdown">
                <li><Link className="dropdown-item" to="/profile">✏️ Edit Profile</Link></li>
                <li><Link className="dropdown-item" to="/settings">⚙️ Settings</Link></li>
                {user && user.role === "investor" && (
                  <li><Link className="dropdown-item" to="/portfolio-analytics">📊 Portfolio Analytics</Link></li>
                )}
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <span className="dropdown-header">🎨 Theme</span>
                </li>
                <li>
                  <button 
                    className={`dropdown-item ${theme === "light" ? "active" : ""}`}
                    onClick={() => handleThemeChange("light")}
                    style={{
                      background: theme === "light" ? "rgba(0,0,0,0.1)" : "transparent",
                      cursor: "pointer"
                    }}
                  >
                    ☀️ Light Theme
                  </button>
                </li>
                <li>
                  <button 
                    className={`dropdown-item ${theme === "dark" ? "active" : ""}`}
                    onClick={() => handleThemeChange("dark")}
                    style={{
                      background: theme === "dark" ? "rgba(0,0,0,0.1)" : "transparent",
                      cursor: "pointer"
                    }}
                  >
                    🌙 Dark Theme
                  </button>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><Link className="dropdown-item" to="/privacy">🔒 Privacy Policy</Link></li>
                <li><Link className="dropdown-item" to="/terms">📋 Terms & Conditions</Link></li>
                <li><Link className="dropdown-item" to="/calculator">🧮 Calculator</Link></li>
                {user && user.role === "startup" && <li><Link className="dropdown-item" to="/chat">💬 Chat</Link></li>}
                <li><hr className="dropdown-divider" /></li>
                {user ? (
                  <li><button className="dropdown-item text-danger" onClick={(e) => { e.preventDefault(); logout(); navigate('/login'); }}>🚪 Logout</button></li>
                ) : (
                  <>
                    <li><Link className="dropdown-item" to="/login">🔐 Login</Link></li>
                    <li><Link className="dropdown-item" to="/register">📝 Sign Up</Link></li>
                  </>
                )}
              </ul>
            </li>
            
            {user ? (
              <>
                <li className="nav-item me-2">
                  <NotificationBell />
                </li>
                <li className="nav-item dropdown me-3">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="accountDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ color: "rgba(255, 255, 255, 0.8)" }}
                  >
                    <span style={{ color: "white" }}>👤 {user.name}</span>
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="accountDropdown">
                    <li>
                      <span className="dropdown-item-text fw-bold">{user.role === "investor" ? "👨‍💼 Investor" : "🚀 Startup"}</span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to={user.role === "investor" ? "/investor" : "/startup"}
                      >
                        {user.role === "investor" ? "Dashboard" : "My Dashboard"}
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      logout();
                      navigate("/login");
                    }}
                  >
                    🚪 Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/login" className="btn btn-outline-light btn-sm me-2">
                    🔐 Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="btn btn-light btn-sm">
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;