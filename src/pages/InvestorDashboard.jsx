import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { listInvestments } from "../services/api";
import InvestmentCard from "../components/InvestmentCard";
import Logo from "../components/Logo";
import NotificationBell from "../components/NotificationBell";
import RecommendedStartups from "../components/RecommendedStartups";
import AnalyticsDashboard from "../components/AnalyticsDashboard";

function InvestorDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
      return;
    }
    if (user && user.role !== "investor") {
      navigate("/startup");
      return;
    }
    if (user) {
      loadInvestments();
    }
  }, [user, navigate, authLoading]);

  const loadInvestments = async () => {
    try {
      const data = await listInvestments();
      setInvestments(data);
    } catch (err) {
      setError(err.message || "Failed to load investments");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getFilteredInvestments = () => {
    return investments.filter((inv) => {
      const matchesSearch = inv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.creator.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "All" || inv.category === filterCategory;
      const matchesStatus = filterStatus === "All" || inv.status === filterStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  };

  if (authLoading || loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading opportunities...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const filteredInvestments = getFilteredInvestments();

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#000000" }}>
      {/* Header/Hero */}
      <div style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", padding: "3rem 0" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-start">
            <div className="flex-grow-1">
              <div className="mb-3">
                <Logo size="medium" showText={true} textColor="white" />
              </div>
              <h1 className="display-5 fw-bold mb-2">Investor Dashboard</h1>
              <p className="lead mb-3 opacity-90">Discover and invest in promising startups</p>
              
              {/* User Info Card */}
              <div style={{ background: "rgba(255, 255, 255, 0.15)", padding: "1rem", borderRadius: "8px", backdropFilter: "blur(10px)" }}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>� Name</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>{user?.name}</div>
                  </div>
                  <div className="col-md-6">
                    <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>💼 Job Title</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>{user?.jobRole || "Not provided"}</div>
                  </div>
                  <div className="col-md-6">
                    <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>📧 Email</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>{user?.email}</div>
                  </div>
                  <div className="col-md-6">
                    <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>📱 Mobile</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>{user?.mobileNumber || "Not provided"}</div>
                  </div>
                  <div className="col-md-6">
                    <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>🏢 Company</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>{user?.companyName || "Not provided"}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-end d-flex gap-3 align-items-start">
              <NotificationBell />
              <button className="btn btn-light" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Analytics Dashboard */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0 fw-bold text-white">📊 Portfolio Overview</h3>
            {user && user.role === "investor" && (
              <button
                className="btn btn-success px-4 py-2 fw-semibold border-0"
                onClick={() => navigate("/portfolio-analytics")}
                style={{ backgroundColor: "#10b981", color: "white" }}
              >
                View Detailed Analytics →
              </button>
            )}
          </div>
          <AnalyticsDashboard />
        </div>

        {/* Recommended Startups */}
        <div className="mb-5">
          <RecommendedStartups investorId={user._id || user.id} />
        </div>
        {error && (
          <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
            ⚠️ {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}

        {/* Filters Section */}
        <div className="card mb-5 shadow-sm" style={{ border: "none" }}>
          <div className="card-body p-4">
            <h5 className="card-title mb-3 fw-bold d-flex align-items-center gap-2">
              <span>🔍</span> Search & Filter
            </h5>
            <div className="row g-3">
              <div className="col-md-5">
                <div className="input-group">
                  <span className="input-group-text" style={{ background: "white", border: "1px solid #e2e8f0" }}>
                    🔎
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by title, description, or founder..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ border: "1px solid #e2e8f0" }}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <option value="All">📂 All Categories</option>
                  <option value="Tech">💻 Tech</option>
                  <option value="Healthcare">⚕️ Healthcare</option>
                  <option value="Finance">💰 Finance</option>
                  <option value="E-commerce">🛍️ E-commerce</option>
                  <option value="Education">📚 Education</option>
                  <option value="Other">⭐ Other</option>
                </select>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <option value="All">📊 All Status</option>
                  <option value="Active">🟢 Active</option>
                  <option value="Funded">✅ Funded</option>
                  <option value="Closed">⏹️ Closed</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredInvestments.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: "3rem" }}>📭</div>
            <h5 className="text-muted mt-3">No investments found</h5>
            <p className="text-muted">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <div className="d-flex align-items-center gap-2">
                <span style={{ fontSize: "1.5rem" }}>📈</span>
                <h5 className="mb-0">
                  Found <strong style={{ color: "#667eea" }}>{filteredInvestments.length}</strong>{" "}
                  {filteredInvestments.length === 1 ? "opportunity" : "opportunities"}
                </h5>
              </div>
            </div>
            
            <div className="row g-4">
              {filteredInvestments.map((inv) => (
                <div key={inv._id} className="col-lg-6 col-xl-4">
                  <InvestmentCard investment={inv} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default InvestorDashboard;
