import { Link } from "react-router-dom";
import Logo from "../components/Logo";

function PrivacyPolicy() {
  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff", minHeight: "100vh" }}>
      <section className="py-4" style={{ backgroundColor: "#1a1a1a", borderBottom: "1px solid #333" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <Link to="/" className="text-decoration-none">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Logo size="small" showText={false} />
                <span className="fw-bold" style={{ color: "#ffffff" }}>Investora</span>
              </div>
            </Link>
            <Link to="/" className="btn btn-outline-light btn-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-2">Privacy Policy</h1>
              <p className="text-muted mb-5">Last Updated: March 1, 2026</p>

              <div className="mb-4">
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora collects basic user information such as name, email, contact details, and company information to provide and improve our platform services.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We use this information to manage accounts, connect investors and startups, and ensure platform security.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We do not sell personal data to third parties. Information may be shared only when required for platform functionality or by law.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We implement reasonable security measures to protect user data, but users are responsible for maintaining the confidentiality of their login credentials.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  By using Investora, you agree to this Privacy Policy.
                </p>
              </div>

              <div className="alert alert-info mt-4" style={{ backgroundColor: "#1a3a52", borderColor: "#00A8E8" }}>
                <p className="mb-0" style={{ color: "#ffffff" }}>
                  If you have questions about this Privacy Policy, contact us at legal@investora.com.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row mb-4" style={{color: '#ffffff'}}>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Investora</h5>
              <p className="text-white">Connecting visionary investors with innovative startups to build the future.</p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Legal</h5>
              <ul className="list-unstyled">
                <li><Link to="/terms" className="text-white text-decoration-none">Terms and Conditions</Link></li>
                <li><Link to="/privacy" className="text-white text-decoration-none">Privacy Policy</Link></li>
                <li><Link to="#" className="text-white text-decoration-none">Cookie Policy</Link></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold mb-3">Contact</h5>
              <ul className="list-unstyled" style={{color: '#ffffff'}}>
                <li>Email: hello@investora.com</li>
                <li>Phone: 1(800) INVEST-1</li>
                <li>Address: 123 Innovation St, Tech City</li>
              </ul>
            </div>
          </div>
          <hr className="bg-secondary" />
          <div className="text-center" style={{color: '#ffffff'}}>
            <p className="mb-0">&copy; 2026 Investora. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PrivacyPolicy;
