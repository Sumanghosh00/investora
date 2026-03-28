import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyMeetings, updateMeetingStatus } from "../services/api";

function Meetings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "";
    if (timestamp.toDate) return timestamp.toDate().toLocaleString();
    if (timestamp.seconds) return new Date(timestamp.seconds * 1000).toLocaleString();
    if (timestamp instanceof Date) return timestamp.toLocaleString();
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return "";
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const data = await getMyMeetings();
        setMeetings(data);
      } catch (err) {
        setError(err.message || "Failed to load meetings");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user, navigate]);

  const handleStatusChange = async (meetingId, newStatus) => {
    try {
      setActionLoading(meetingId);
      await updateMeetingStatus(meetingId, newStatus);
      setMeetings((current) =>
        current.map((m) => (m.id === meetingId ? { ...m, status: newStatus } : m))
      );
    } catch (err) {
      setError(err.message || "Failed to update meeting status");
    } finally {
      setActionLoading(null);
    }
  };

  const renderMeetingActions = (meeting) => {
    if (user.role === "startup") {
      if (meeting.status === "pending") {
        return (
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-success"
              onClick={() => handleStatusChange(meeting.id, "approved")}
              disabled={actionLoading === meeting.id}
            >
              {actionLoading === meeting.id ? "..." : "Approve"}
            </button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => handleStatusChange(meeting.id, "rejected")}
              disabled={actionLoading === meeting.id}
            >
              {actionLoading === meeting.id ? "..." : "Reject"}
            </button>
          </div>
        );
      }
      return (
        <span className={`badge ${meeting.status === "approved" ? "bg-success" : "bg-danger"}`}>
          {meeting.status}
        </span>
      );
    }

    // Investor view
    return (
      <span className={`badge ${meeting.status === "approved" ? "bg-success" : meeting.status === "rejected" ? "bg-danger" : "bg-secondary"}`}>
        {meeting.status}
      </span>
    );
  };

  const renderJoinLink = (meeting) => {
    if (meeting.mode === "online") {
      if (!meeting.meetingLink) return <span className="text-muted">No meeting link provided</span>;
      return (
        <a href={meeting.meetingLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary">
          Join Meeting
        </a>
      );
    }

    // Offline
    return <span className="text-muted">Location: {meeting.location || "—"}</span>;
  };

  const heading = user?.role === "investor" ? "My Meeting Requests" : "Incoming Meeting Requests";

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#000000" }}>
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <div>
            <h1 className="display-5 fw-bold text-white">{heading}</h1>
            <p className="text-muted">
              {user?.role === "investor"
                ? "View the status of meetings you've requested with startup founders."
                : "Review and respond to meeting requests from investors interested in your startup."}
            </p>
          </div>
          <div>
            <button className="btn btn-outline-light" onClick={() => navigate(user?.role === "investor" ? "/investor" : "/startup")}>← Back to Dashboard</button>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            ⚠️ {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading meetings...</p>
          </div>
        ) : meetings.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: "3rem" }}>📭</div>
            <h5 className="text-muted mt-3">No meetings found</h5>
            <p className="text-muted">Schedule a meeting from a startup profile or wait for investors to request a meeting.</p>
          </div>
        ) : (
          <div className="row g-4">
            {meetings.map((meeting) => (
              <div key={meeting.id} className="col-lg-6">
                <div className="card shadow-sm" style={{ border: "none", borderRadius: "1.5rem" }}>
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="card-title mb-1">{meeting.title || "Meeting Request"}</h5>
                        <p className="text-muted mb-1" style={{ fontSize: "0.9rem" }}>
                          {user.role === "investor" ? (
                            <>
                              With <strong>{meeting.startupName || "Startup"}</strong>
                            </>
                          ) : (
                            <>
                              From <strong>{meeting.investorName || "Investor"}</strong>
                            </>
                          )}
                        </p>
                        <p className="mb-0 text-muted" style={{ fontSize: "0.85rem" }}>
                          {meeting.date} • {meeting.time} • {meeting.mode === "online" ? "Online" : "Offline"}
                        </p>
                      </div>
                      <div>{renderMeetingActions(meeting)}</div>
                    </div>

                    <div className="mb-3">
                      <div className="text-muted small mb-1">Agenda / Notes</div>
                      <p className="mb-0" style={{ whiteSpace: "pre-line" }}>{meeting.agenda || "No notes provided"}</p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div>{renderJoinLink(meeting)}</div>
                      <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                        {formatTimestamp(meeting.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Meetings;
