import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function RecommendedStartups() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role !== "investor") return;

    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5001/api/recommendations/${user.id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch recommendations");
        }

        const data = await response.json();
        setRecommendations(data.recommendations || []);
      } catch (err) {
        setError(err.message);
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user]);

  if (!user || user.role !== "investor") return null;

  return (
    <div className="mt-5">
      <div className="mb-4">
        <h2 className="display-6 fw-bold" style={{ color: "#1a2332" }}>
          ⭐ Recommended For You
        </h2>
        <p className="text-muted">
          Startups tailored to your interests
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <p className="text-muted">No recommendations available yet.</p>
        </div>
      ) : (
        <div className="row g-4">
          {recommendations.slice(0, 6).map((startup) => (
            <div key={startup._id} className="col-md-6 col-lg-4">
              <div
                className="card h-100 shadow-sm"
                style={{
                  borderRadius: "1.25rem",
                  border: "none",
                  transition: "transform 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 0.75rem 1.5rem rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0.125rem 0.25rem rgba(0,0,0,0.075)";
                }}
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{startup.title}</h5>
                    {startup.creator?.isVerified && (
                      <span title="Verified" style={{ fontSize: "1.2rem" }}>
                        ✅
                      </span>
                    )}
                  </div>

                  <p className="text-muted mb-2">
                    <strong>By:</strong> {startup.creator?.name}
                  </p>

                  <p className="text-muted small mb-3" style={{ minHeight: "40px" }}>
                    {startup.description?.substring(0, 80)}...
                  </p>

                  <div className="mb-3">
                    <span
                      className="badge me-2"
                      style={{
                        backgroundColor: "#667eea",
                        color: "white",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "0.5rem",
                      }}
                    >
                      {startup.category || "Tech"}
                    </span>
                    <span
                      className="badge"
                      style={{
                        backgroundColor: "#e3f2fd",
                        color: "#1976d2",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "0.5rem",
                      }}
                    >
                      {startup.companyStage}
                    </span>
                  </div>

                  <div className="row text-center mb-3">
                    <div className="col-6">
                      <small className="text-muted">Funding Goal</small>
                      <p className="mb-0" style={{ fontWeight: "bold", color: "#667eea" }}>
                        ${(startup.fundingGoal / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <div className="col-6">
                      <small className="text-muted">Equity</small>
                      <p className="mb-0" style={{ fontWeight: "bold", color: "#667eea" }}>
                        {startup.equity}%
                      </p>
                    </div>
                  </div>

                  {startup.creator?.averageRating > 0 && (
                    <div className="mb-3">
                      <small className="text-muted">Rating: </small>
                      <span style={{ color: "#ffc107" }}>
                        {"⭐".repeat(Math.round(startup.creator.averageRating))}
                      </span>
                      <small className="ms-1 text-muted">({startup.creator.totalRatings})</small>
                    </div>
                  )}

                  <button
                    className="btn btn-sm fw-bold w-100"
                    style={{
                      backgroundColor: "#667eea",
                      color: "white",
                      borderRadius: "0.75rem",
                      border: "none",
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecommendedStartups;
