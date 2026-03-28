import { useState, useEffect } from "react";

function StarRating({ userId, onRate, readOnly = false }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!userId || readOnly) return;
    
    const fetchExistingRating = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/ratings/${userId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (response.ok) {
          const data = await response.json();
          if (data.ratings && data.ratings.length > 0) {
            setRating(data.ratings[0].rating);
            setReview(data.ratings[0].review);
          }
        }
      } catch (error) {
        console.error("Error fetching rating:", error);
      }
    };

    fetchExistingRating();
  }, [userId, readOnly]);

  const handleSubmitRating = async () => {
    if (!rating) {
      alert("Please select a rating");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5001/api/ratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          fromUserId: localStorage.getItem("userId"),
          toUserId: userId,
          rating,
          review,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        onRate && onRate();
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      console.error("Error submitting rating:", error);
    } finally {
      setLoading(false);
    }
  };

  if (readOnly) {
    return (
      <div className="d-flex align-items-center">
        <div className="me-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} style={{ color: star <= rating ? "#ffc107" : "#ddd", fontSize: "1.2rem" }}>
              ★
            </span>
          ))}
        </div>
        <span className="text-muted small">{rating.toFixed(1)} / 5</span>
      </div>
    );
  }

  return (
    <div className="card shadow-sm" style={{ borderRadius: "1rem", border: "none" }}>
      <div className="card-body p-4">
        <h6 className="fw-bold mb-3">Rate & Review</h6>

        {/* Star Rating */}
        <div className="mb-3">
          <div className="d-flex gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className="btn p-0"
                style={{
                  fontSize: "2rem",
                  color: star <= (hoverRating || rating) ? "#ffc107" : "#ddd",
                  border: "none",
                  cursor: readOnly ? "default" : "pointer",
                }}
                onMouseEnter={() => !readOnly && setHoverRating(star)}
                onMouseLeave={() => !readOnly && setHoverRating(0)}
                onClick={() => !readOnly && setRating(star)}
              >
                ★
              </button>
            ))}
          </div>
          <small className="text-muted">
            {hoverRating > 0 ? hoverRating : rating > 0 ? `${rating} / 5` : "Select rating"}
          </small>
        </div>

        {/* Review Text */}
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Write your review (optional)"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows="3"
            disabled={readOnly}
            style={{ borderRadius: "0.5rem" }}
          />
        </div>

        {!readOnly && (
          <button
            className="btn w-100 fw-bold"
            style={{
              backgroundColor: "#667eea",
              color: "white",
              borderRadius: "0.5rem",
              border: "none",
            }}
            onClick={handleSubmitRating}
            disabled={loading || !rating}
          >
            {loading ? "Submitting..." : submitted ? "✓ Submitted!" : "Submit Rating"}
          </button>
        )}
      </div>
    </div>
  );
}

export default StarRating;
