import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createInvestment, listInvestments, updateUserProfile, getMyMeetings, updateMeetingStatus } from "../services/api";
import InvestmentCard from "../components/InvestmentCard";
import Logo from "../components/Logo";

function StartupDashboard() {
  const { user, logout, setAuthData } = useAuth();
  const navigate = useNavigate();
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    companyName: user?.companyName || "",
    companyDetails: user?.companyDetails || "",
    companyAddress: user?.companyAddress || "",
    ownerDesignation: user?.ownerDesignation || "",
    ownerPhone: user?.ownerPhone || "",
    totalShareholders: user?.totalShareholders || 0,
    registrationNumber: user?.registrationNumber || "",
    yearFounded: user?.yearFounded || "",
    employeeCount: user?.employeeCount || 0,
  });
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: "",
    fundingGoal: "",
    category: "Tech",
    minInvestment: "1000",
    maxInvestment: "1000000",
    equity: "0",
    duration: "",
    location: "",
    industry: "",
    companyStage: "Idea",
  });
  const [myInvestments, setMyInvestments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loadingInvestments, setLoadingInvestments] = useState(true);

  const [meetingRequests, setMeetingRequests] = useState([]);
  const [loadingMeetings, setLoadingMeetings] = useState(true);
  const [meetingError, setMeetingError] = useState("");
  const [meetingActionLoading, setMeetingActionLoading] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "startup") {
      navigate("/investor");
      return;
    }
    loadMyInvestments();
    loadMeetingRequests();
  }, [user, navigate, loadMyInvestments, loadMeetingRequests]);

  useEffect(() => {
    if (user) {
      setProfileData({
        companyName: user.companyName || "",
        companyDetails: user.companyDetails || "",
        companyAddress: user.companyAddress || "",
        ownerDesignation: user.ownerDesignation || "",
        ownerPhone: user.ownerPhone || "",
        totalShareholders: user.totalShareholders || 0,
        registrationNumber: user.registrationNumber || "",
        yearFounded: user.yearFounded || "",
        employeeCount: user.employeeCount || 0,
      });
    }
  }, [user]);

  const loadMyInvestments = useCallback(async () => {
    try {
      setLoadingInvestments(true);
      const data = await listInvestments();
      // Normalize user ID where the property can be id or _id
      const userId = user?._id || user?.id;
      // Filter investments created by this user
      const userInvestments = data.filter((inv) => {
        const creatorId = inv.creator?._id || inv.creator?.id;
        return creatorId === userId;
      });
      setMyInvestments(userInvestments);
    } catch (err) {
      console.error("Failed to load investments", err);
      setError("Failed to load your investments. Please try again.");
    } finally {
      setLoadingInvestments(false);
    }
  }, [user?.id, user?._id]);

  const loadMeetingRequests = useCallback(async () => {
    setLoadingMeetings(true);
    setMeetingError("");
    try {
      const data = await getMyMeetings();
      setMeetingRequests(data);
    } catch (err) {
      setMeetingError(err.message || "Failed to load meeting requests");
    } finally {
      setLoadingMeetings(false);
    }
  }, [getMyMeetings]);

  const handleMeetingAction = async (meetingId, newStatus) => {
    try {
      setMeetingActionLoading(meetingId);
      await updateMeetingStatus(meetingId, newStatus);
      setMeetingRequests((current) =>
        current.map((m) => (m.id === meetingId ? { ...m, status: newStatus } : m))
      );
    } catch (err) {
      setMeetingError(err.message || "Failed to update meeting status");
    } finally {
      setMeetingActionLoading(null);
    }
  };

  const handleProfileInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateProfile = async () => {
    if (!profileData.companyName) {
      setError("Company name is required");
      return;
    }

    setProfileLoading(true);
    try {
      const updated = await updateUserProfile(profileData);
      setAuthData(updated, localStorage.getItem("token"));
      setSuccess("✅ Company profile updated successfully!");
      setEditingProfile(false);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to update profile: " + (err.message || "Unknown error"));
    } finally {
      setProfileLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateInvestment = async () => {
    setError("");
    setSuccess("");

    // Validation
    if (!formData.title || !formData.description || !formData.fundingGoal || !formData.duration || !formData.location || !formData.industry) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const newInvestment = await createInvestment({
        title: formData.title,
        description: formData.description,
        amount: parseFloat(formData.amount || 0),
        fundingGoal: parseFloat(formData.fundingGoal),
        category: formData.category,
        minInvestment: parseFloat(formData.minInvestment),
        maxInvestment: parseFloat(formData.maxInvestment),
        equity: parseFloat(formData.equity),
        duration: parseInt(formData.duration),
        location: formData.location,
        industry: formData.industry,
        companyStage: formData.companyStage,
      });

      setSuccess("✅ Investment opportunity created successfully!");
      setMyInvestments((prev) => [newInvestment, ...prev]);
      setFormData({
        title: "",
        description: "",
        amount: "",
        fundingGoal: "",
        category: "Tech",
        minInvestment: "1000",
        maxInvestment: "1000000",
        equity: "0",
        duration: "",
        location: "",
        industry: "",
        companyStage: "Idea",
      });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message || "Failed to create investment");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loadingInvestments && loadingMeetings) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#000000" }}>
        <div className="text-center text-white">
          <div className="spinner-border text-success" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#000000" }}>
      {/* Header/Hero */}
      <div style={{ background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)", color: "white", padding: "3rem 0" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <div className="mb-3">
                <Logo size="medium" showText={true} textColor="white" />
              </div>
              <h1 className="display-5 fw-bold mb-2">🚀 Startup Dashboard</h1>
              <p className="lead mb-0 opacity-90">Manage your company profile and investment opportunities</p>
            </div>
            <div className="text-end">
              <div className="mb-2" style={{ fontSize: "1.2rem" }}>
                👋 Welcome, <strong>{user?.name}</strong>
              </div>
              <button className="btn btn-light" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Alerts */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
            ⚠️ {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}
        {success && (
          <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
            {success}
            <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
          </div>
        )}

        {/* Company Profile Section */}
        <div className="mb-5">
          <div className="card shadow-sm" style={{ border: "none", borderRadius: "1.5rem", borderLeft: "5px solid #48bb78" }}>
            <div className="card-header" style={{ background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)", color: "white", borderRadius: "1.5rem 1.5rem 0 0" }}>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 d-flex align-items-center gap-2">
                  <span>🏢</span> Company Profile
                </h5>
                <button
                  className="btn btn-sm btn-light"
                  onClick={() => setEditingProfile(!editingProfile)}
                >
                  {editingProfile ? "Cancel" : "✏️ Edit Profile"}
                </button>
              </div>
            </div>
            <div className="card-body p-4">
              {editingProfile ? (
                // Edit Mode
                <div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Company Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        name="companyName"
                        className="form-control"
                        value={profileData.companyName}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Registration Number</label>
                      <input
                        type="text"
                        name="registrationNumber"
                        className="form-control"
                        value={profileData.registrationNumber}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Company Details</label>
                    <textarea
                      name="companyDetails"
                      className="form-control"
                      rows="3"
                      placeholder="Describe your company, vision, and mission..."
                      value={profileData.companyDetails}
                      onChange={handleProfileInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Company Address</label>
                    <input
                      type="text"
                      name="companyAddress"
                      className="form-control"
                      placeholder="Full company address"
                      value={profileData.companyAddress}
                      onChange={handleProfileInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Year Founded</label>
                      <input
                        type="number"
                        name="yearFounded"
                        className="form-control"
                        placeholder="e.g., 2022"
                        value={profileData.yearFounded || ""}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Total Shareholders</label>
                      <input
                        type="number"
                        name="totalShareholders"
                        className="form-control"
                        value={profileData.totalShareholders}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Employee Count</label>
                      <input
                        type="number"
                        name="employeeCount"
                        className="form-control"
                        value={profileData.employeeCount}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Owner Designation</label>
                      <input
                        type="text"
                        name="ownerDesignation"
                        className="form-control"
                        placeholder="e.g., CEO, Founder"
                        value={profileData.ownerDesignation}
                        onChange={handleProfileInputChange}
                        style={{ border: "1px solid #e2e8f0" }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Owner Phone</label>
                    <input
                      type="tel"
                      name="ownerPhone"
                      className="form-control"
                      placeholder="Contact number"
                      value={profileData.ownerPhone}
                      onChange={handleProfileInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>

                  <button
                    className="btn w-100 fw-bold mt-3"
                    onClick={handleUpdateProfile}
                    disabled={profileLoading}
                    style={{
                      background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
                      color: "white",
                      border: "none",
                    }}
                  >
                    {profileLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      "💾 Save Profile Changes"
                    )}
                  </button>
                </div>
              ) : (
                // View Mode
                <div>
                  <div className="row mb-4">
                    <div className="col-md-6">
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#667eea", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          🏢 Company Name
                        </div>
                        <h5 className="mb-0">{user?.companyName || "Not provided"}</h5>
                      </div>
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#667eea", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          📋 Registration Number
                        </div>
                        <p className="mb-0">{profileData.registrationNumber || "Not provided"}</p>
                      </div>
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#667eea", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          📅 Year Founded
                        </div>
                        <p className="mb-0">{profileData.yearFounded || "Not provided"}</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#48bb78", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          👥 Total Shareholders
                        </div>
                        <h5 className="mb-0">{profileData.totalShareholders || 0} <span style={{ fontSize: "0.8rem", color: "#999" }}>shareholders</span></h5>
                      </div>
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#48bb78", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          👨‍💼 Employees
                        </div>
                        <p className="mb-0">{profileData.employeeCount || 0} employees</p>
                      </div>
                      <div className="mb-4">
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#48bb78", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                          🎯 Owner Designation
                        </div>
                        <p className="mb-0">{profileData.ownerDesignation || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                  {profileData.companyDetails && (
                    <div className="mb-4" style={{ paddingTop: "1.5rem", borderTop: "1px solid #e2e8f0" }}>
                      <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#764ba2", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                        📖 Company Details
                      </div>
                      <p style={{ lineHeight: "1.6" }}>{profileData.companyDetails}</p>
                    </div>
                  )}

                  {profileData.companyAddress && (
                    <div className="mb-4">
                      <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#764ba2", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                        📍 Company Address
                      </div>
                      <p className="mb-0">{profileData.companyAddress}</p>
                    </div>
                  )}

                  {profileData.ownerPhone && (
                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#764ba2", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                        📞 Owner Contact
                      </div>
                      <p className="mb-0">{profileData.ownerPhone}</p>
                    </div>
                  )}

                  {!profileData.companyName && !profileData.companyDetails && !profileData.companyAddress && (
                    <div className="alert alert-info" style={{ border: "none", backgroundColor: "rgba(49, 130, 206, 0.1)" }}>
                      ℹ️ Complete your company profile to help investors learn more about your startup!
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Incoming Meeting Requests */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="card shadow-sm" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-header" style={{ background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)", color: "white", borderRadius: "1.5rem 1.5rem 0 0" }}>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 d-flex align-items-center gap-2">
                    <span>📅</span> Meeting Requests
                  </h5>
                  <button className="btn btn-sm btn-light" onClick={() => navigate("/incoming-meetings")}>View All</button>
                </div>
              </div>
              <div className="card-body p-4">
                {meetingError && (
                  <div className="alert alert-danger" role="alert">
                    ⚠️ {meetingError}
                  </div>
                )}
                {loadingMeetings ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3 text-muted">Loading meeting requests...</p>
                  </div>
                ) : meetingRequests.length === 0 ? (
                  <div className="text-center py-4">
                    <div style={{ fontSize: "2.5rem" }}>📭</div>
                    <p className="text-muted">No meeting requests yet. Investors will request meetings from the deal profile.</p>
                  </div>
                ) : (
                  <div className="row g-3">
                    {meetingRequests.slice(0, 3).map((meeting) => (
                      <div key={meeting.id} className="col-md-6">
                        <div className="border rounded p-3" style={{ borderColor: "rgba(0,0,0,0.1)" }}>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <div className="fw-bold">{meeting.title || "Meeting Request"}</div>
                              <div className="text-muted small">From: {meeting.investorName || "Investor"}</div>
                            </div>
                            <span className={`badge ${meeting.status === "approved" ? "bg-success" : meeting.status === "rejected" ? "bg-danger" : "bg-secondary"}`}>
                              {meeting.status}
                            </span>
                          </div>
                          <div className="text-muted" style={{ fontSize: "0.85rem" }}>
                            {meeting.date} • {meeting.time}
                          </div>
                          <div className="mt-2 d-flex gap-2">
                            {meeting.status === "pending" && (
                              <>
                                <button
                                  className="btn btn-sm btn-success"
                                  onClick={() => handleMeetingAction(meeting.id, "approved")}
                                  disabled={meetingActionLoading === meeting.id}
                                >
                                  Approve
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleMeetingAction(meeting.id, "rejected")}
                                  disabled={meetingActionLoading === meeting.id}
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            {meeting.status !== "pending" && (
                              <span className="text-muted" style={{ fontSize: "0.8rem" }}>
                                Last updated: {new Date(meeting.createdAt).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Create Investment Form */}
        <div className="row mb-5">
          <div className="col-lg-8">
            <div className="card shadow-sm" style={{ border: "none", borderRadius: "1.5rem" }}>
              <div className="card-header" style={{ background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)", color: "white", borderRadius: "1.5rem 1.5rem 0 0" }}>
                <h5 className="mb-0 d-flex align-items-center gap-2">
                  <span>✨</span> Create New Investment Opportunity
                </h5>
              </div>
              <div className="card-body p-4">
                {/* Alerts */}
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
                    ⚠️ {error}
                    <button type="button" className="btn-close" onClick={() => setError("")}></button>
                  </div>
                )}
                {success && (
                  <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
                    {success}
                    <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
                  </div>
                )}
                {/* Basic Information */}
                <h6 className="mb-3 fw-bold d-flex align-items-center gap-2" style={{ color: "#48bb78" }}>
                  <span>📋</span> Basic Information
                </h6>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="title" className="form-label fw-bold">
                      Project Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      className="form-control"
                      placeholder="e.g., AI-Powered Analytics Platform"
                      value={formData.title}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="industry" className="form-label fw-bold">
                      Industry <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      id="industry"
                      name="industry"
                      className="form-control"
                      placeholder="e.g., Technology, Healthcare"
                      value={formData.industry}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label fw-bold">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    className="form-control"
                    rows="4"
                    placeholder="Describe your investment opportunity, vision, and market opportunity..."
                    value={formData.description}
                    onChange={handleInputChange}
                    style={{ border: "1px solid #e2e8f0" }}
                  />
                </div>

                {/* Funding Information */}
                <hr className="my-4" style={{ borderColor: "#e2e8f0" }} />
                <h6 className="mb-3 fw-bold d-flex align-items-center gap-2" style={{ color: "#667eea" }}>
                  <span>💰</span> Funding Information
                </h6>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="fundingGoal" className="form-label fw-bold">
                      Funding Goal ($) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      id="fundingGoal"
                      name="fundingGoal"
                      className="form-control"
                      placeholder="e.g., 500000"
                      value={formData.fundingGoal}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="amount" className="form-label fw-bold">
                      Current Seeking ($)
                    </label>
                    <input
                      type="number"
                      id="amount"
                      name="amount"
                      className="form-control"
                      placeholder="Amount currently seeking"
                      value={formData.amount}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="minInvestment" className="form-label fw-bold">
                      Minimum Investment ($)
                    </label>
                    <input
                      type="number"
                      id="minInvestment"
                      name="minInvestment"
                      className="form-control"
                      value={formData.minInvestment}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="maxInvestment" className="form-label fw-bold">
                      Maximum Investment ($)
                    </label>
                    <input
                      type="number"
                      id="maxInvestment"
                      name="maxInvestment"
                      className="form-control"
                      value={formData.maxInvestment}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="equity" className="form-label fw-bold">
                      Equity Offering (%)
                    </label>
                    <input
                      type="number"
                      id="equity"
                      name="equity"
                      className="form-control"
                      placeholder="0"
                      step="0.1"
                      value={formData.equity}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="duration" className="form-label fw-bold">
                      Duration (months) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      id="duration"
                      name="duration"
                      className="form-control"
                      placeholder="e.g., 36"
                      value={formData.duration}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    />
                  </div>
                </div>

                {/* Additional Information */}
                <hr className="my-4" style={{ borderColor: "#e2e8f0" }} />
                <h6 className="mb-3 fw-bold d-flex align-items-center gap-2" style={{ color: "#764ba2" }}>
                  <span>ℹ️</span> Additional Information
                </h6>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="category" className="form-label fw-bold">
                      Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="form-select"
                      value={formData.category}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    >
                      <option value="Tech">💻 Tech</option>
                      <option value="Healthcare">⚕️ Healthcare</option>
                      <option value="Finance">💰 Finance</option>
                      <option value="E-commerce">🛍️ E-commerce</option>
                      <option value="Education">📚 Education</option>
                      <option value="Other">⭐ Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="companyStage" className="form-label fw-bold">
                      Company Stage
                    </label>
                    <select
                      id="companyStage"
                      name="companyStage"
                      className="form-select"
                      value={formData.companyStage}
                      onChange={handleInputChange}
                      style={{ border: "1px solid #e2e8f0" }}
                    >
                      <option value="Idea">💡 Idea</option>
                      <option value="MVP">🏗️ MVP</option>
                      <option value="Early Stage">🌱 Early Stage</option>
                      <option value="Growth">📈 Growth</option>
                      <option value="Series A+">🚀 Series A+</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="location" className="form-label fw-bold">
                    Location <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="form-control"
                    placeholder="e.g., San Francisco, CA"
                    value={formData.location}
                    onChange={handleInputChange}
                    style={{ border: "1px solid #e2e8f0" }}
                  />
                </div>

                <button
                  className="btn btn-lg w-100 fw-bold"
                  onClick={handleCreateInvestment}
                  disabled={loading}
                  style={{
                    background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
                    color: "white",
                    border: "none",
                    marginTop: "1.5rem",
                  }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Creating...
                    </>
                  ) : (
                    "🎯 Create Investment Opportunity"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* My Investments */}
        <div>
          <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <span>📊</span> My Investment Opportunities
          </h3>
          {loadingInvestments ? (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: "#48bb78" }} role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading your opportunities...</p>
            </div>
          ) : myInvestments.length === 0 ? (
            <div className="text-center py-5">
              <div style={{ fontSize: "3rem" }}>📭</div>
              <h5 className="text-muted mt-3">No investment opportunities yet</h5>
              <p className="text-muted">Create your first one above to get started!</p>
            </div>
          ) : (
            <div className="row g-4">
              {myInvestments.map((inv) => (
                <div key={inv._id} className="col-lg-6 col-xl-4">
                  <InvestmentCard investment={inv} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StartupDashboard;
