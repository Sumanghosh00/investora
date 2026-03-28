import { useState, useEffect } from "react";

function RatingsDisplay({ userId }) {
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRatings();
  }, [userId]);

  const fetchRatings = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/ratings/${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.ok) {
        const data = await response.json();
        setRatings(data.ratings || []);
        setAverageRating(data.averageRating || 0);
      }
    } catch (error) {
      console.error("Error fetching ratings:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="d-flex align-items-center gap-1">
        <span style={{ color: "#ffc107", fontSize: "0.9rem" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>{star <= rating ? "★" : "☆"}</span>
          ))}
        </span>
        <span className="fw-bold">{rating.toFixed(1)}</span>
      </div>
    );
  };

  if (loading) {
    return <div className="text-muted">Loading ratings...</div>;
  }

  return (
    <div className="card shadow-sm" style={{ borderRadius: "1rem", border: "none" }}>
      <div className="card-body p-4">
        <h6 className="fw-bold mb-3">⭐ Ratings & Reviews</h6>

        {/* Average Rating */}
        {averageRating > 0 && (
          <div className="mb-4 p-3 bg-light rounded">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <small className="text-muted">Average Rating</small>
                <h5 className="mb-0 fw-bold">{averageRating.toFixed(1)} / 5</h5>
              </div>
              {renderStars(averageRating)}
            </div>
            <small className="text-muted mt-2">Based on {ratings.length} reviews</small>
          </div>
        )}

        {/* Reviews List */}
        {ratings.length > 0 ? (
          <div className="space-y-3">
            {ratings.map((rating, idx) => (
              <div key={idx} className="border-top pt-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <p className="fw-bold mb-1">
                      {rating.fromUserName || "Anonymous"}
                    </p>
                    <span
                      className="badge"
                      style={{
                        backgroundColor: "#667eea",
                        color: "white",
                        borderRadius: "0.25rem",
                      }}
                    >
                      {rating.rating} ⭐
                    </span>
                  </div>
                  <small className="text-muted">
                    {new Date(rating.createdAt).toLocaleDateString()}
                  </small>
                </div>
                {rating.review && <p className="mb-0 text-muted">{rating.review}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-4">No reviews yet</p>
        )}
      </div>
    </div>
  );
}

export default RatingsDisplay;
