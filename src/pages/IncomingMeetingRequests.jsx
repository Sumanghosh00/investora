import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyMeetings, updateMeetingStatus } from "../services/api";
import Toast from "../components/Toast";

function IncomingMeetingRequests() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // Filter meetings to show only incoming requests (for startup owners)
  const incomingRequests = meetings.filter((m) => m.status === "pending");
  const approvedMeetings = meetings.filter((m) => m.status === "approved");
  const rejectedMeetings = meetings.filter((m) => m.status === "rejected");

  useEffect(() => {
    if (!user || user.role !== "startup") {
      navigate("/login");
      return;
    }

    const loadMeetings = async () => {
      try {
        setLoading(true);
        const data = await getMyMeetings();
        setMeetings(data || []);
      } catch (err) {
        console.error("Failed to load meetings:", err);
        setError(err.message || "Failed to load meetings");
        setToastType("error");
        setToastMessage(err.message || "Failed to load meetings");
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    loadMeetings();
  }, [user, navigate]);

  const handleStatusChange = async (meetingId, newStatus) => {
    try {
      setActionLoading(meetingId);
      await updateMeetingStatus(meetingId, newStatus);

      // Update local state
      setMeetings((current) =>
        current.map((m) => (m.id === meetingId ? { ...m, status: newStatus } : m))
      );

      setToastType("success");
      setToastMessage(
        newStatus === "approved"
          ? "Meeting approved successfully!"
          : "Meeting rejected successfully!"
      );
      setShowToast(true);
    } catch (err) {
      console.error("Failed to update meeting status:", err);
      setToastType("error");
      setToastMessage(err.message || "Failed to update meeting status");
      setShowToast(true);
    } finally {
      setActionLoading(null);
    }
  };

  const renderMeetingCard = (meeting) => {
    return (
      <div key={meeting.id} className="col-lg-6 mb-4">
        <div
          className="card shadow-sm h-100"
          style={{
            border: "none",
            borderRadius: "1.25rem",
            overflow: "hidden",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)";
          }}
        >
          <div className="card-body p-4">
            {/* Header with title and status badge */}
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h5 className="card-title mb-1 fw-bold">{meeting.title}</h5>
                <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>
                  From{" "}
                  <strong style={{ color: "#667eea" }}>
                    {meeting.investorName || "Investor"}
                  </strong>
                </p>
              </div>
              <div>
                <span
                  className="badge fw-bold"
                  style={{
                    padding: "0.5rem 0.75rem",
                    borderRadius: "0.5rem",
                    backgroundColor:
                      meeting.status === "pending"
                        ? "#ffc107"
                        : meeting.status === "approved"
                        ? "#28a745"
                        : "#dc3545",
                    color: meeting.status === "pending" ? "#000" : "#fff",
                  }}
                >
                  {meeting.status.charAt(0).toUpperCase() +
                    meeting.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Meeting Details */}
            <div className="mb-3" style={{ fontSize: "0.95rem" }}>
              <div className="mb-2">
                <span className="text-muted">📅 Date & Time: </span>
                <strong>
                  {meeting.date} at {meeting.time}
                </strong>
              </div>
              <div className="mb-2">
                <span className="text-muted">🌐 Mode: </span>
                <strong>
                  {meeting.mode === "online" ? "📱 Online" : "📍 Offline"}
                </strong>
              </div>

              {/* Meeting Link or Location */}
              <div className="mb-2">
                {meeting.mode === "online" ? (
                  meeting.meetingLink ? (
                    <>
                      <span className="text-muted">Link: </span>
                      <a
                        href={meeting.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-primary"
                        style={{ borderRadius: "0.5rem" }}
                      >
                        Join Meeting
                      </a>
                    </>
                  ) : (
                    <span className="text-muted">No meeting link provided</span>
                  )
                ) : (
                  <>
                    <span className="text-muted">📍 Location: </span>
                    <strong>{meeting.location || "Not specified"}</strong>
                  </>
                )}
              </div>
            </div>

            {/* Agenda Section */}
            {meeting.agenda && (
              <div
                className="mb-3 p-3"
                style={{
                  backgroundColor: "#f8f9fa",
                  borderRadius: "0.75rem",
                  borderLeft: "4px solid #667eea",
                }}
              >
                <p className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>
                  <strong>Agenda / Notes:</strong>
                </p>
                <p className="mb-0" style={{ whiteSpace: "pre-line" }}>
                  {meeting.agenda}
                </p>
              </div>
            )}

            {/* Action Buttons (for pending meetings) */}
            {meeting.status === "pending" && (
              <div className="d-flex gap-2 mt-4">
                <button
                  className="btn btn-success flex-grow-1"
                  onClick={() => handleStatusChange(meeting.id, "approved")}
                  disabled={actionLoading === meeting.id}
                  style={{
                    borderRadius: "0.75rem",
                    fontWeight: "bold",
                    padding: "0.6rem",
                  }}
                >
                  {actionLoading === meeting.id ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Approving...
                    </>
                  ) : (
                    "✓ Approve"
                  )}
                </button>
                <button
                  className="btn btn-danger flex-grow-1"
                  onClick={() => handleStatusChange(meeting.id, "rejected")}
                  disabled={actionLoading === meeting.id}
                  style={{
                    borderRadius: "0.75rem",
                    fontWeight: "bold",
                    padding: "0.6rem",
                  }}
                >
                  {actionLoading === meeting.id ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Rejecting...
                    </>
                  ) : (
                    "✕ Reject"
                  )}
                </button>
              </div>
            )}

            {/* Approved Meeting Info */}
            {meeting.status === "approved" && meeting.mode === "online" && (
              <div className="mt-4">
                <a
                  href={meeting.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-100"
                  style={{
                    borderRadius: "0.75rem",
                    fontWeight: "bold",
                    padding: "0.6rem",
                  }}
                >
                  Join Meeting
                </a>
              </div>
            )}

            {/* Timestamp */}
            <div className="text-muted mt-3" style={{ fontSize: "0.8rem" }}>
              Requested: {new Date(meeting.createdAt).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading meeting requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container py-5">
        {/* Toast Notification */}
        {showToast && (
          <Toast
            message={toastMessage}
            type={toastType}
            onClose={() => setShowToast(false)}
          />
        )}

        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col">
            <div>
              <h1 className="display-5 fw-bold" style={{ color: "#1a2332" }}>
                📥 Incoming Meeting Requests
              </h1>
              <p className="text-muted" style={{ fontSize: "1.05rem" }}>
                Review and respond to meeting requests from investors interested in your startup.
              </p>
            </div>
          </div>
          <div className="col-auto">
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/startup")}
              style={{ borderRadius: "0.75rem" }}
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            className="alert alert-danger alert-dismissible fade show mb-4"
            role="alert"
          >
            ⚠️ {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError("")}
            ></button>
          </div>
        )}

        {/* Pending Requests Section */}
        {incomingRequests.length > 0 && (
          <div className="mb-5">
            <h2 className="h4 fw-bold mb-4" style={{ color: "#1a2332" }}>
              🕐 Pending Requests ({incomingRequests.length})
            </h2>
            <div className="row">
              {incomingRequests.map((meeting) => renderMeetingCard(meeting))}
            </div>
          </div>
        )}

        {/* Approved Meetings Section */}
        {approvedMeetings.length > 0 && (
          <div className="mb-5">
            <h2 className="h4 fw-bold mb-4" style={{ color: "#28a745" }}>
              ✓ Approved Meetings ({approvedMeetings.length})
            </h2>
            <div className="row">
              {approvedMeetings.map((meeting) => renderMeetingCard(meeting))}
            </div>
          </div>
        )}

        {/* Rejected Meetings Section */}
        {rejectedMeetings.length > 0 && (
          <div className="mb-5">
            <h2 className="h4 fw-bold mb-4" style={{ color: "#dc3545" }}>
              ✕ Rejected Requests ({rejectedMeetings.length})
            </h2>
            <div className="row">
              {rejectedMeetings.map((meeting) => renderMeetingCard(meeting))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {meetings.length === 0 && (
          <div
            className="text-center py-5"
            style={{
              backgroundColor: "white",
              borderRadius: "1.25rem",
              padding: "3rem",
            }}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📭</div>
            <h4 className="fw-bold" style={{ color: "#1a2332" }}>
              No meeting requests yet
            </h4>
            <p className="text-muted">
              Meeting requests from investors will appear here. Share your startup profile to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default IncomingMeetingRequests;
