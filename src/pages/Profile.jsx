import { Link } from "react-router-dom";
import Logo from "../components/Logo";

export default function Profile() {
  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff", minHeight: "100vh" }}>
      <section className="py-4" style={{ backgroundColor: "#1a1a1a", borderBottom: "1px solid #333" }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Logo size="small" showText={false} />
            <span className="fw-bold" style={{ color: "#ffffff" }}>Profile</span>
          </div>
          <Link to="/" className="btn btn-outline-light btn-sm">Back</Link>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm" style={{ backgroundColor: "#0f1620", border: "1px solid #222" }}>
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-3">Your Profile</h3>
                  <p className="text-muted">This page will display user profile details (name, email, role, company, contact, etc.).</p>
                  <p className="text-muted">You can extend this page to allow editing profile fields and uploading avatars.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
