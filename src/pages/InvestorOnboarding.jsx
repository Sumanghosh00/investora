import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

function InvestorOnboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Redirect if not an investor
    if (user && user.role !== "investor") {
      navigate("/startup-onboarding", { replace: true });
    }
  }, [user, navigate]);

  const handleSkip = () => {
    navigate("/investor");
  };

  const handleComplete = () => {
    navigate("/investor");
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #0F3460 0%, #00A8E8 100%)", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg" style={{ borderRadius: "1rem", overflow: "hidden" }}>
              {/* Header */}
              <div style={{ background: "var(--gradient-primary)", color: "white", padding: "2rem", textAlign: "center" }}>
                <div className="mb-3">
                  <Logo size="medium" showText={false} />
                </div>
                <h1 className="mb-0">Welcome, Investor!</h1>
              </div>

              {/* Content */}
              <div style={{ padding: "3rem" }}>
                <h2 className="mb-4">Let's get you started</h2>
                <p className="lead text-muted mb-4">
                  You're joining a community of forward-thinking investors ready to discover and fund the next generation of startups.
                </p>

                {/* Features */}
                <div className="row g-4 mb-5">
                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>🔍</div>
                      <div>
                        <h5 className="fw-bold">Discover Opportunities</h5>
                        <p className="text-muted">Browse curated startup deals aligned with your investment criteria and interests.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>📊</div>
                      <div>
                        <h5 className="fw-bold">Track Performance</h5>
                        <p className="text-muted">Monitor your portfolio in real-time with detailed metrics and updates from founders.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>🤝</div>
                      <div>
                        <h5 className="fw-bold">Network & Collaborate</h5>
                        <p className="text-muted">Connect with fellow investors, share insights, and collaborate on syndicate deals.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>💡</div>
                      <div>
                        <h5 className="fw-bold">Get Expert Support</h5>
                        <p className="text-muted">Access mentorship from industry experts and educational resources to grow your skills.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your Profile Info */}
                <div style={{ background: "var(--light-bg)", padding: "1.5rem", borderRadius: "0.75rem", marginBottom: "2rem" }}>
                  <h5 className="fw-bold mb-3">Your Profile</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Name</p>
                      <p className="fw-bold">{user?.name}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Job Title</p>
                      <p className="fw-bold">{user?.jobRole}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Company</p>
                      <p className="fw-bold">{user?.companyName || "Not specified"}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Email</p>
                      <p className="fw-bold">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex gap-3">
                  <button
                    className="btn btn-primary btn-lg flex-grow-1"
                    onClick={handleComplete}
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    Start Investing Now 🚀
                  </button>
                  <button className="btn btn-outline-secondary btn-lg" onClick={handleSkip}>
                    Skip for Now
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Info */}
            <div className="text-center mt-4 text-white">
              <p className="mb-2">Have questions? Check our help center or contact support</p>
              <a href="#" style={{ color: "#1fb4ff", textDecoration: "none" }}>
                View Documentation →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvestorOnboarding;
