import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

function StartupOwnerOnboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Redirect if not a startup owner
    if (user && user.role !== "startup") {
      navigate("/investor-onboarding", { replace: true });
    }
  }, [user, navigate]);

  const handleSkip = () => {
    navigate("/startup");
  };

  const handleComplete = () => {
    navigate("/startup");
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #5e3fbf 0%, #00A8E8 100%)", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg" style={{ borderRadius: "1rem", overflow: "hidden" }}>
              {/* Header */}
              <div style={{ background: "var(--gradient-secondary)", color: "white", padding: "2rem", textAlign: "center" }}>
                <div className="mb-3">
                  <Logo size="medium" showText={false} />
                </div>
                <h1 className="mb-0">Welcome, Founder!</h1>
              </div>

              {/* Content */}
              <div style={{ padding: "3rem" }}>
                <h2 className="mb-4">Launch your fundraising journey</h2>
                <p className="lead text-muted mb-4">
                  You're joining an exclusive network of innovative startups ready to connect with qualified investors and secure the funding you need to scale.
                </p>

                {/* Features */}
                <div className="row g-4 mb-5">
                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>📢</div>
                      <div>
                        <h5 className="fw-bold">Pitch Your Vision</h5>
                        <p className="text-muted">Create compelling pitch decks and showcase your startup to a curated pool of investors.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>💰</div>
                      <div>
                        <h5 className="fw-bold">Raise Capital</h5>
                        <p className="text-muted">Access flexible funding options and connect with sophisticated investors ready to fund growth.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>👥</div>
                      <div>
                        <h5 className="fw-bold">Build Your Network</h5>
                        <p className="text-muted">Connect with other founders, investors, and mentors to accelerate your growth.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex gap-3">
                      <div style={{ fontSize: "2rem" }}>🎓</div>
                      <div>
                        <h5 className="fw-bold">Get Expert Guidance</h5>
                        <p className="text-muted">Access mentorship programs, resources, and workshops to enhance your fundraising strategy.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your Startup Info */}
                <div style={{ background: "var(--light-bg)", padding: "1.5rem", borderRadius: "0.75rem", marginBottom: "2rem" }}>
                  <h5 className="fw-bold mb-3">Your Startup Profile</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Founder Name</p>
                      <p className="fw-bold">{user?.name}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Role</p>
                      <p className="fw-bold">{user?.jobRole}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Startup Name</p>
                      <p className="fw-bold">{user?.companyName || "Not specified yet"}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-1">Email</p>
                      <p className="fw-bold">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Next Steps */}
                <div style={{ background: "#f9fafb", padding: "1.5rem", borderRadius: "0.75rem", marginBottom: "2rem", borderLeft: "4px solid var(--accent-color)" }}>
                  <h5 className="fw-bold mb-3">📋 Next Steps</h5>
                  <ol className="mb-0">
                    <li className="mb-2">Complete your startup profile with detailed information</li>
                    <li className="mb-2">Upload your pitch deck and financial projections</li>
                    <li className="mb-2">Create investment offerings (equity, SAFE, etc.)</li>
                    <li className="mb-2">Share your startup with investors in your network</li>
                  </ol>
                </div>

                {/* Action Buttons */}
                <div className="d-flex gap-3">
                  <button
                    className="btn btn-primary btn-lg flex-grow-1"
                    onClick={handleComplete}
                    style={{ background: "var(--gradient-secondary)" }}
                  >
                    Go to Dashboard 📊
                  </button>
                  <button className="btn btn-outline-secondary btn-lg" onClick={handleSkip}>
                    Skip for Now
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Info */}
            <div className="text-center mt-4 text-white">
              <p className="mb-2">Join our creator community and get the support you need</p>
              <a href="#" style={{ color: "#1fb4ff", textDecoration: "none" }}>
                View Startup Resources →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StartupOwnerOnboarding;
