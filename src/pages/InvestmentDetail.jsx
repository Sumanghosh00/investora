import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getInvestmentById, investInProject, scheduleMeeting } from "../services/api";

function InvestmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [investment, setInvestment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [investing, setInvesting] = useState(false);

  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [meetingData, setMeetingData] = useState({
    title: "",
    date: "",
    time: "",
    mode: "online",
    linkOrLocation: "",
    agenda: "",
  });
  const [meetingSubmitting, setMeetingSubmitting] = useState(false);
  const [meetingSuccess, setMeetingSuccess] = useState("");
  const [meetingError, setMeetingError] = useState("");

  useEffect(() => {
    loadInvestment();
  }, [id]);

  const loadInvestment = async () => {
    try {
      const data = await getInvestmentById(id);
      setInvestment(data);
    } catch (err) {
      setError(err.message || "Failed to load investment");
    } finally {
      setLoading(false);
    }
  };

  const handleInvest = async () => {
    if (!investmentAmount || investmentAmount <= 0) {
      setError("Please enter a valid investment amount");
      return;
    }

    setInvesting(true);
    try {
      const updated = await investInProject(id, parseFloat(investmentAmount));
      setInvestment(updated);
      setInvestmentAmount("");
      setError("");
      alert("Investment successful!");
    } catch (err) {
      setError(err.message || "Failed to invest");
    } finally {
      setInvesting(false);
    }
  };

  const resetMeetingForm = () => {
    setMeetingData({
      title: "",
      date: "",
      time: "",
      mode: "online",
      linkOrLocation: "",
      agenda: "",
    });
    setMeetingError("");
    setMeetingSuccess("");
  };

  const handleMeetingSubmit = async () => {
    if (!user) {
      setMeetingError("You must be logged in to request a meeting.");
      return;
    }

    if (!meetingData.title || !meetingData.date || !meetingData.time) {
      setMeetingError("Please fill in all required fields.");
      return;
    }

    if (!meetingData.linkOrLocation) {
      setMeetingError("Please provide a meeting link (online) or location (offline).");
      return;
    }

    setMeetingSubmitting(true);
    try {
      await scheduleMeeting({
        title: meetingData.title,
        investorId: user._id,
        investorName: user.name,
        startupId: investment.creator._id,
        startupName: investment.creator.name,
        date: meetingData.date,
        time: meetingData.time,
        mode: meetingData.mode,
        meetingLink: meetingData.mode === "online" ? meetingData.linkOrLocation : "",
        location: meetingData.mode === "offline" ? meetingData.linkOrLocation : "",
        agenda: meetingData.agenda,
      });

      setMeetingSuccess("✅ Meeting request sent! The startup owner will review your request.");
      resetMeetingForm();
      setShowMeetingModal(false);
    } catch (err) {
      setMeetingError(err.message || "Failed to send meeting request.");
    } finally {
      setMeetingSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border" style={{ color: "#667eea" }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading investment details...</p>
        </div>
      </div>
    );
  }

  if (!investment) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">⚠️ Investment not found</div>
        <button className="btn btn-primary" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    );
  }

  const progressPercentage = (investment.raisedAmount / investment.fundingGoal) * 100;
  const isCreator = user?._id === investment.creator._id;

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#000000" }}>
      <div className="container py-5">
        {/* Back Button */}
        <button className="btn btn-outline-secondary btn-sm mb-4" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
            ⚠️ {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}

        {/* Header */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
            <div>
              <h1 className="display-5 fw-bold mb-2">{investment.title}</h1>
              <p className="text-muted mb-0">
                <strong style={{ color: "#667eea" }}>{investment.creator.name}</strong> • {investment.location}
              </p>
            </div>
            <div className="d-flex gap-2 flex-wrap justify-content-end">
              <span className="badge bg-success" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}>
                {investment.status === "Active" ? "🟢" : investment.status === "Funded" ? "✅" : "⏹️"} {investment.status}
              </span>
              <span className="badge" style={{ background: "#667eea", color: "white", padding: "0.5rem 1rem", fontSize: "0.9rem" }}>
                {investment.category}
              </span>
              <span className="badge bg-light text-dark" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}>
                {investment.companyStage}
              </span>
            </div>
          </div>
        </div>

        <div className="row gap-4">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Funding Card */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold d-flex align-items-center gap-2">
                  <span>📊</span> Funding Progress
                </h5>
                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2 fw-bold">
                    <span>Progress</span>
                    <span style={{ color: "#667eea", fontSize: "1.2rem" }}>{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="progress" style={{ height: "20px", borderRadius: "999px" }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{
                        width: `${Math.min(progressPercentage, 100)}%`,
                        background: "linear-gradient(90deg, #48bb78 0%, #38a169 100%)",
                        borderRadius: "999px",
                      }}
                    >
                      {Math.round(progressPercentage)}%
                    </div>
                  </div>
                </div>
                <div className="row text-center g-3">
                  <div className="col-md-3">
                    <div className="text-muted small">Raised</div>
                    <h6 style={{ color: "#667eea" }}>${investment.raisedAmount?.toLocaleString() || 0}</h6>
                  </div>
                  <div className="col-md-3">
                    <div className="text-muted small">Goal</div>
                    <h6 style={{ color: "#667eea" }}>${investment.fundingGoal?.toLocaleString() || 0}</h6>
                  </div>
                  <div className="col-md-3">
                    <div className="text-muted small">Remaining</div>
                    <h6 style={{ color: "#764ba2" }}>${(investment.fundingGoal - investment.raisedAmount)?.toLocaleString() || 0}</h6>
                  </div>
                  <div className="col-md-3">
                    <div className="text-muted small">Investors</div>
                    <h6 style={{ color: "#48bb78" }}>{investment.investors?.length || 0}</h6>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-3 fw-bold d-flex align-items-center gap-2">
                  <span>📖</span> About This Opportunity
                </h5>
                <p className="card-text text-muted" style={{ lineHeight: "1.8" }}>
                  {investment.description}
                </p>
              </div>
            </div>

            {/* Key Information */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold d-flex align-items-center gap-2">
                  <span>ℹ️</span> Key Information
                </h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Industry</div>
                    <p className="mb-0">{investment.industry}</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Location</div>
                    <p className="mb-0">{investment.location}</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Minimum Investment</div>
                    <p className="mb-0 fw-bold" style={{ color: "#667eea" }}>
                      ${investment.minInvestment?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Maximum Investment</div>
                    <p className="mb-0 fw-bold" style={{ color: "#667eea" }}>
                      ${investment.maxInvestment?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Duration</div>
                    <p className="mb-0">{investment.duration} months</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">Equity Offered</div>
                    <p className="mb-0 fw-bold" style={{ color: "#48bb78" }}>
                      {investment.equity}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Stage */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-3 fw-bold d-flex align-items-center gap-2">
                  <span>🚀</span> Company Details
                </h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">📊 Company Stage</div>
                    <p className="mb-0 mt-2">
                      <span
                        className="badge fw-bold"
                        style={{
                          fontSize: "0.85rem",
                          padding: "0.5rem 1rem",
                          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          color: "white",
                        }}
                      >
                        {investment.companyStage}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">📈 Growth Potential</div>
                    <p className="mb-0 mt-2">
                      <span className="badge bg-success fw-bold" style={{ fontSize: "0.85rem", padding: "0.5rem 1rem" }}>
                        High Growth Opportunity
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">⏱️ Investment Timeline</div>
                    <p className="mb-0 mt-2 fw-bold">{investment.duration} Months</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="text-muted small fw-bold">🎯 Target Return</div>
                    <p className="mb-0 mt-2 fw-bold" style={{ color: "#48bb78" }}>
                      {investment.equity ? `${investment.equity}% Equity` : "Profit Share"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Highlights */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold d-flex align-items-center gap-2">
                  <span>⭐</span> Investment Highlights
                </h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="highlight-item" style={{ padding: "1rem", backgroundColor: "rgba(72, 187, 120, 0.1)", borderRadius: "0.8rem", border: "1px solid rgba(72, 187, 120, 0.2)" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>✅</div>
                      <div className="fw-bold" style={{ fontSize: "0.9rem" }}>Verified Track Record</div>
                      <div className="text-muted small mt-1">Founder has successful exits</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="highlight-item" style={{ padding: "1rem", backgroundColor: "rgba(102, 126, 234, 0.1)", borderRadius: "0.8rem", border: "1px solid rgba(102, 126, 234, 0.2)" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>💼</div>
                      <div className="fw-bold" style={{ fontSize: "0.9rem" }}>Expert Team</div>
                      <div className="text-muted small mt-1">Industry veterans leading</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="highlight-item" style={{ padding: "1rem", backgroundColor: "rgba(118, 75, 162, 0.1)", borderRadius: "0.8rem", border: "1px solid rgba(118, 75, 162, 0.2)" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📊</div>
                      <div className="fw-bold" style={{ fontSize: "0.9rem" }}>Strong Market Fit</div>
                      <div className="text-muted small mt-1">Growing demand in market</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="highlight-item" style={{ padding: "1rem", backgroundColor: "rgba(237, 137, 54, 0.1)", borderRadius: "0.8rem", border: "1px solid rgba(237, 137, 54, 0.2)" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🎯</div>
                      <div className="fw-bold" style={{ fontSize: "0.9rem" }}>Clear Exit Strategy</div>
                      <div className="text-muted small mt-1">Defined acquisition/IPO path</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Use of Funds */}
            <div className="card shadow-sm mb-4" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold d-flex align-items-center gap-2">
                  <span>💰</span> Use of Funds
                </h5>
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center">
                    <div className="fw-bold me-3" style={{ minWidth: "35%", color: "#667eea" }}>Product Development</div>
                    <div className="flex-grow-1" style={{ backgroundColor: "rgba(102, 126, 234, 0.2)", borderRadius: "999px", height: "8px" }}>
                      <div style={{ width: "35%", backgroundColor: "#667eea", height: "100%", borderRadius: "999px" }}></div>
                    </div>
                    <div className="ms-3 fw-bold">35%</div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="fw-bold me-3" style={{ minWidth: "35%", color: "#48bb78" }}>Marketing & Sales</div>
                    <div className="flex-grow-1" style={{ backgroundColor: "rgba(72, 187, 120, 0.2)", borderRadius: "999px", height: "8px" }}>
                      <div style={{ width: "30%", backgroundColor: "#48bb78", height: "100%", borderRadius: "999px" }}></div>
                    </div>
                    <div className="ms-3 fw-bold">30%</div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="fw-bold me-3" style={{ minWidth: "35%", color: "#ed8936" }}>Team Building</div>
                    <div className="flex-grow-1" style={{ backgroundColor: "rgba(237, 137, 54, 0.2)", borderRadius: "999px", height: "8px" }}>
                      <div style={{ width: "20%", backgroundColor: "#ed8936", height: "100%", borderRadius: "999px" }}></div>
                    </div>
                    <div className="ms-3 fw-bold">20%</div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="fw-bold me-3" style={{ minWidth: "35%", color: "#764ba2" }}>Operations</div>
                    <div className="flex-grow-1" style={{ backgroundColor: "rgba(118, 75, 162, 0.2)", borderRadius: "999px", height: "8px" }}>
                      <div style={{ width: "15%", backgroundColor: "#764ba2", height: "100%", borderRadius: "999px" }}></div>
                    </div>
                    <div className="ms-3 fw-bold">15%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Factors */}
            <div className="card shadow-sm" style={{ border: "none", borderRadius: "1.5rem", borderLeft: "4px solid #ed8936" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold d-flex align-items-center gap-2">
                  <span>⚠️</span> Important Disclaimers
                </h5>
                <ul className="mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.8" }}>
                  <li className="mb-2">This investment carries risk of loss. Past performance is not indicative of future results.</li>
                  <li className="mb-2">Early-stage investments are highly speculative and illiquid.</li>
                  <li className="mb-2">Only invest capital you can afford to lose.</li>
                  <li>Please review financial documents and conduct due diligence.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Investment Card */}
            <div className="card shadow-sm sticky-top" style={{ border: "none", borderRadius: "1.5rem", top: "20px" }}>
              <div className="card-body p-4">
                <h5 className="card-title mb-3 fw-bold">💼 Invest Now</h5>

                {isCreator ? (
                  <div className="alert alert-info" style={{ border: "none", backgroundColor: "rgba(49, 130, 206, 0.1)", borderLeft: "4px solid #3182ce" }}>
                    ℹ️ You are the creator of this investment.
                  </div>
                ) : investment.status === "Funded" ? (
                  <div className="alert alert-warning" style={{ border: "none", backgroundColor: "rgba(237, 137, 54, 0.1)", borderLeft: "4px solid #ed8936" }}>
                    ✅ This investment is already fully funded.
                  </div>
                ) : investment.status === "Closed" ? (
                  <div className="alert alert-secondary" style={{ border: "none", backgroundColor: "#e2e8f0", borderLeft: "4px solid #a0aec0" }}>
                    ⏹️ This investment opportunity is closed.
                  </div>
                ) : (
                  <>
                    <div className="mb-3">
                      <label htmlFor="investmentAmount" className="form-label fw-bold">
                        Investment Amount
                      </label>
                      <div className="input-group">
                        <span className="input-group-text" style={{ backgroundColor: "white", border: "1px solid #e2e8f0" }}>
                          $
                        </span>
                        <input
                          type="number"
                          className="form-control"
                          id="investmentAmount"
                          placeholder="Enter amount"
                          value={investmentAmount}
                          onChange={(e) => setInvestmentAmount(e.target.value)}
                          min={investment.minInvestment}
                          max={investment.maxInvestment}
                          style={{ border: "1px solid #e2e8f0" }}
                        />
                      </div>
                      <small className="text-muted d-block mt-2">
                        Min: ${investment.minInvestment?.toLocaleString() || 0} | Max: ${investment.maxInvestment?.toLocaleString() || 0}
                      </small>
                    </div>

                    <button
                      className="btn w-100 fw-bold"
                      onClick={handleInvest}
                      disabled={investing || !investmentAmount}
                      style={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white",
                        border: "none",
                        padding: "0.75rem",
                      }}
                    >
                      {investing ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Investing...
                        </>
                      ) : (
                        "🎯 Invest Now"
                      )}
                    </button>

                    {user?.role === "investor" && !isCreator && (
                      <button
                        className="btn btn-outline-secondary w-100 mt-3"
                        onClick={() => {
                          resetMeetingForm();
                          setShowMeetingModal(true);
                        }}
                        disabled={meetingSubmitting}
                      >
                        📅 Schedule Meeting
                      </button>
                    )}
                  </>
                )}

                <div className="mt-4 pt-4" style={{ borderTop: "1px solid #e2e8f0" }}>
                  <h6 className="mb-3 fw-bold">Quick Stats</h6>
                  <div className="row text-center">
                    <div className="col-6 mb-3">
                      <div className="text-muted small">Remaining</div>
                      <strong style={{ color: "#764ba2" }}>
                        ${(investment.fundingGoal - investment.raisedAmount)?.toLocaleString() || 0}
                      </strong>
                    </div>
                    <div className="col-6 mb-3">
                      <div className="text-muted small">Investors</div>
                      <strong style={{ color: "#48bb78" }}>{investment.investors?.length || 0}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creator Info */}
            <div className="card shadow-sm mt-3" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-body p-4">
                <h6 className="card-title mb-3 fw-bold">👤 Created By</h6>
                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle me-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "1.25rem",
                      fontWeight: "bold",
                    }}
                  >
                    {investment.creator.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="mb-0">
                      <strong>{investment.creator.name}</strong>
                    </p>
                    <p className="text-muted small mb-0">{investment.creator.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showMeetingModal && (
        <div className="position-fixed top-0 start-0 w-100 h-100" style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1050 }}>
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="bg-white rounded shadow" style={{ width: "90%", maxWidth: "550px" }}>
              <div className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="mb-1">📅 Schedule a Meeting</h5>
                    <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
                      Request a meeting with {investment.creator.name}.
                    </p>
                  </div>
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setShowMeetingModal(false)}
                  >
                    ✕
                  </button>
                </div>

                {meetingError && (
                  <div className="alert alert-danger" role="alert">
                    ⚠️ {meetingError}
                  </div>
                )}
                {meetingSuccess && (
                  <div className="alert alert-success" role="alert">
                    {meetingSuccess}
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label fw-bold">Meeting Title</label>
                  <input
                    className="form-control"
                    value={meetingData.title}
                    onChange={(e) => setMeetingData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Intro call to discuss growth strategy"
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={meetingData.date}
                      onChange={(e) => setMeetingData((prev) => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Time</label>
                    <input
                      type="time"
                      className="form-control"
                      value={meetingData.time}
                      onChange={(e) => setMeetingData((prev) => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Mode</label>
                  <select
                    className="form-select"
                    value={meetingData.mode}
                    onChange={(e) => setMeetingData((prev) => ({ ...prev, mode: e.target.value }))}
                  >
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">
                    {meetingData.mode === "online" ? "Meeting Link" : "Location"}
                  </label>
                  <input
                    className="form-control"
                    value={meetingData.linkOrLocation}
                    onChange={(e) => setMeetingData((prev) => ({ ...prev, linkOrLocation: e.target.value }))}
                    placeholder={
                      meetingData.mode === "online"
                        ? "https://zoom.us/j/123456789"
                        : "e.g., 123 Main St, New York, NY"
                    }
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Agenda / Notes</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    value={meetingData.agenda}
                    onChange={(e) => setMeetingData((prev) => ({ ...prev, agenda: e.target.value }))}
                    placeholder="Add a short agenda or topics you want to cover"
                  />
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => setShowMeetingModal(false)}
                    disabled={meetingSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleMeetingSubmit}
                    disabled={meetingSubmitting}
                  >
                    {meetingSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      "Send Request"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default InvestmentDetail;
