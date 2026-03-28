import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { scheduleMeeting, listInvestments } from "../services/api";
import Toast from "../components/Toast";

function ScheduleMeeting() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    startupId: "",
    startupName: "",
    date: "",
    time: "",
    mode: "online",
    meetingLink: "",
    location: "",
    agenda: "",
  });
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingStartups, setLoadingStartups] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "investor") {
      navigate("/login");
      return;
    }

    // Fetch all investments to get startup list
    const fetchStartups = async () => {
      try {
        setLoadingStartups(true);
        const investments = await listInvestments();
        // Extract unique startups from investments
        const uniqueStartups = [];
        const seenIds = new Set();
        investments.forEach((inv) => {
          if (inv.startupId && !seenIds.has(inv.startupId)) {
            seenIds.add(inv.startupId);
            uniqueStartups.push({
              id: inv.startupId,
              name: inv.startupName || "Unknown Startup",
            });
          }
        });
        setStartups(uniqueStartups);
      } catch (err) {
        console.error("Failed to load startups:", err);
        setError("Failed to load startups. Please try again.");
      } finally {
        setLoadingStartups(false);
      }
    };

    fetchStartups();
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStartupChange = (e) => {
    const startupId = e.target.value;
    const selectedStartup = startups.find((s) => s.id === startupId);
    setFormData((prev) => ({
      ...prev,
      startupId,
      startupName: selectedStartup?.name || "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!formData.title.trim()) {
      setError("Meeting title is required");
      return;
    }
    if (!formData.startupId) {
      setError("Please select a startup");
      return;
    }
    if (!formData.date) {
      setError("Meeting date is required");
      return;
    }
    if (!formData.time) {
      setError("Meeting time is required");
      return;
    }
    if (formData.mode === "online" && !formData.meetingLink.trim()) {
      setError("Meeting link is required for online meetings");
      return;
    }
    if (formData.mode === "offline" && !formData.location.trim()) {
      setError("Location is required for offline meetings");
      return;
    }

    try {
      setLoading(true);
      await scheduleMeeting(formData);

      setSuccess("Meeting scheduled successfully!");
      setShowToast(true);

      // Reset form
      setFormData({
        title: "",
        startupId: "",
        startupName: "",
        date: "",
        time: "",
        mode: "online",
        meetingLink: "",
        location: "",
        agenda: "",
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate("/incoming-meetings");
      }, 2000);
    } catch (err) {
      console.error("Error scheduling meeting:", err);
      setError(err.message || "Failed to schedule meeting. Please try again.");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header */}
            <div className="mb-5">
              <h1 className="display-5 fw-bold" style={{ color: "#1a2332" }}>
                Schedule a Meeting
              </h1>
              <p className="text-muted" style={{ fontSize: "1.1rem" }}>
                Request a meeting with a startup founder to discuss investment opportunities
              </p>
            </div>

            {/* Toast Notifications */}
            {showToast && (
              <Toast
                message={success || error}
                type={success ? "success" : "error"}
                onClose={() => setShowToast(false)}
              />
            )}

            {/* Form Card */}
            <div
              className="card shadow-lg"
              style={{
                border: "none",
                borderRadius: "1.5rem",
                overflow: "hidden",
              }}
            >
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  {/* Meeting Title */}
                  <div className="mb-4">
                    <label htmlFor="title" className="form-label fw-bold">
                      Meeting Title <span style={{ color: "#e74c3c" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g., Series A Funding Discussion"
                      style={{
                        borderRadius: "0.75rem",
                        border: "2px solid #e9ecef",
                      }}
                    />
                  </div>

                  {/* Investor Name (Read-only) */}
                  <div className="mb-4">
                    <label htmlFor="investorName" className="form-label fw-bold">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="investorName"
                      value={user?.name || ""}
                      disabled
                      style={{
                        borderRadius: "0.75rem",
                        backgroundColor: "#f0f0f0",
                      }}
                    />
                  </div>

                  {/* Startup Selection */}
                  <div className="mb-4">
                    <label htmlFor="startup" className="form-label fw-bold">
                      Select Startup <span style={{ color: "#e74c3c" }}>*</span>
                    </label>
                    {loadingStartups ? (
                      <div className="text-muted">Loading startups...</div>
                    ) : startups.length === 0 ? (
                      <div className="alert alert-info">
                        No startups found. No investments created yet.
                      </div>
                    ) : (
                      <select
                        className="form-select form-select-lg"
                        id="startup"
                        value={formData.startupId}
                        onChange={handleStartupChange}
                        style={{
                          borderRadius: "0.75rem",
                          border: "2px solid #e9ecef",
                        }}
                      >
                        <option value="">Select a startup...</option>
                        {startups.map((startup) => (
                          <option key={startup.id} value={startup.id}>
                            {startup.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Date and Time Row */}
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <label htmlFor="date" className="form-label fw-bold">
                        Date <span style={{ color: "#e74c3c" }}>*</span>
                      </label>
                      <input
                        type="date"
                        className="form-control form-control-lg"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split("T")[0]}
                        style={{
                          borderRadius: "0.75rem",
                          border: "2px solid #e9ecef",
                        }}
                      />
                    </div>
                    <div className="col-md-6 mb-4">
                      <label htmlFor="time" className="form-label fw-bold">
                        Time <span style={{ color: "#e74c3c" }}>*</span>
                      </label>
                      <input
                        type="time"
                        className="form-control form-control-lg"
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        style={{
                          borderRadius: "0.75rem",
                          border: "2px solid #e9ecef",
                        }}
                      />
                    </div>
                  </div>

                  {/* Meeting Mode */}
                  <div className="mb-4">
                    <label htmlFor="mode" className="form-label fw-bold">
                      Meeting Mode <span style={{ color: "#e74c3c" }}>*</span>
                    </label>
                    <select
                      className="form-select form-select-lg"
                      id="mode"
                      name="mode"
                      value={formData.mode}
                      onChange={handleInputChange}
                      style={{
                        borderRadius: "0.75rem",
                        border: "2px solid #e9ecef",
                      }}
                    >
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                    </select>
                  </div>

                  {/* Meeting Link (if online) */}
                  {formData.mode === "online" && (
                    <div className="mb-4">
                      <label
                        htmlFor="meetingLink"
                        className="form-label fw-bold"
                      >
                        Meeting Link <span style={{ color: "#e74c3c" }}>*</span>
                      </label>
                      <input
                        type="url"
                        className="form-control form-control-lg"
                        id="meetingLink"
                        name="meetingLink"
                        value={formData.meetingLink}
                        onChange={handleInputChange}
                        placeholder="e.g., https://zoom.us/..."
                        style={{
                          borderRadius: "0.75rem",
                          border: "2px solid #e9ecef",
                        }}
                      />
                    </div>
                  )}

                  {/* Location (if offline) */}
                  {formData.mode === "offline" && (
                    <div className="mb-4">
                      <label
                        htmlFor="location"
                        className="form-label fw-bold"
                      >
                        Location <span style={{ color: "#e74c3c" }}>*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., 123 Main St, Seattle, WA"
                        style={{
                          borderRadius: "0.75rem",
                          border: "2px solid #e9ecef",
                        }}
                      />
                    </div>
                  )}

                  {/* Agenda */}
                  <div className="mb-4">
                    <label htmlFor="agenda" className="form-label fw-bold">
                      Agenda / Notes (Optional)
                    </label>
                    <textarea
                      className="form-control"
                      id="agenda"
                      name="agenda"
                      value={formData.agenda}
                      onChange={handleInputChange}
                      placeholder="Describe what you'd like to discuss (investment amount, timeline, etc.)"
                      rows="4"
                      style={{
                        borderRadius: "0.75rem",
                        border: "2px solid #e9ecef",
                      }}
                    />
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

                  {/* Buttons */}
                  <div className="d-flex gap-3">
                    <button
                      type="submit"
                      className="btn btn-lg fw-bold flex-grow-1"
                      style={{
                        backgroundColor: "#667eea",
                        color: "white",
                        borderRadius: "0.75rem",
                        border: "none",
                        padding: "0.75rem 1.5rem",
                      }}
                      disabled={loading || loadingStartups}
                    >
                      {loading ? "Scheduling..." : "Schedule Meeting"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-lg fw-bold"
                      style={{
                        backgroundColor: "#f0f0f0",
                        color: "#333",
                        borderRadius: "0.75rem",
                        border: "none",
                        padding: "0.75rem 1.5rem",
                      }}
                      onClick={() => navigate("/investor")}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScheduleMeeting;
