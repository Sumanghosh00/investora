import { Link } from "react-router-dom";

function InvestmentCard({ investment }) {
  const progressPercentage = (investment.raisedAmount / investment.fundingGoal) * 100;

  const getCategoryIcon = (category) => {
    const icons = {
      Tech: "💻",
      Healthcare: "⚕️",
      Finance: "💰",
      "E-commerce": "🛍️",
      Education: "📚",
      Other: "⭐",
    };
    return icons[category] || "⭐";
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      Tech: "primary",
      Healthcare: "success",
      Finance: "info",
      "E-commerce": "warning",
      Education: "danger",
      Other: "secondary",
    };
    return colors[category] || "secondary";
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      Active: "success",
      Funded: "info",
      Closed: "secondary",
    };
    return colors[status] || "secondary";
  };

  const getCompanyStageBgColor = (stage) => {
    const colors = {
      Idea: "rgba(102, 126, 234, 0.1)",
      MVP: "rgba(237, 137, 54, 0.1)",
      "Early Stage": "rgba(72, 187, 120, 0.1)",
      Growth: "rgba(49, 130, 206, 0.1)",
      "Series A+": "rgba(118, 75, 162, 0.1)",
    };
    return colors[stage] || "rgba(160, 174, 192, 0.1)";
  };

  return (
    <div className="card investment-card h-100 shadow-sm" style={{ borderRadius: "1.25rem", border: "none", overflow: "hidden", transition: "transform 0.3s ease, box-shadow 0.3s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.12)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)"; }}>
      {/* Image Section */}
      <div className="investment-card-image" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", padding: "2rem", textAlign: "center", fontSize: "3rem", color: "white" }}>
        {getCategoryIcon(investment.category)}
      </div>

      <div className="card-body d-flex flex-column">
        {/* Title and Category Badge */}
        <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
          <h5 className="card-title mb-0" style={{ flex: 1, fontSize: "1.1rem", fontWeight: "600" }}>
            {investment.title}
          </h5>
          <span className={`badge bg-${getCategoryBadgeColor(investment.category)}`} style={{ whiteSpace: "nowrap", padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}>
            {investment.category}
          </span>
        </div>

        {/* Creator Info */}
        <p className="card-text text-muted small mb-2">
          By <strong style={{ color: "#667eea" }}>{investment.creator?.name}</strong>
        </p>

        {/* Location & Industry */}
        <p className="card-text text-muted small mb-3" style={{ fontSize: "0.85rem" }}>
          📍 {investment.location} • 🏭 {investment.industry}
        </p>

        {/* Description */}
        <p className="card-text text-muted mb-3" style={{ minHeight: "45px", fontSize: "0.95rem", lineHeight: "1.5", flex: 1 }}>
          {investment.description.substring(0, 95)}
          {investment.description.length > 95 ? "..." : ""}
        </p>

        {/* Funding Progress */}
        <div className="progress-wrapper mb-3">
          <div className="d-flex justify-content-between mb-2" style={{ fontSize: "0.85rem" }}>
            <span className="fw-bold">Funding Progress</span>
            <span className="fw-bold" style={{ color: "#667eea" }}>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="progress" style={{ height: "10px", borderRadius: "999px" }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{
                width: `${Math.min(progressPercentage, 100)}%`,
                background: "linear-gradient(90deg, #48bb78 0%, #38a169 100%)",
                borderRadius: "999px",
              }}
            ></div>
          </div>
        </div>

        {/* Funding Stats Grid */}
        <div className="row text-center mb-3 small g-2">
          <div className="col-6 mb-2" style={{ padding: "0.5rem" }}>
            <div className="text-muted" style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase" }}>
              Raised
            </div>
            <strong style={{ color: "#667eea", fontSize: "0.95rem", display: "block", marginTop: "0.25rem" }}>
              ${(investment.raisedAmount / 1000).toFixed(1)}K
            </strong>
          </div>
          <div className="col-6 mb-2" style={{ padding: "0.5rem" }}>
            <div className="text-muted" style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase" }}>
              Goal
            </div>
            <strong style={{ color: "#667eea", fontSize: "0.95rem", display: "block", marginTop: "0.25rem" }}>
              ${(investment.fundingGoal / 1000).toFixed(1)}K
            </strong>
          </div>
          <div className="col-6" style={{ padding: "0.5rem" }}>
            <div className="text-muted" style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase" }}>
              Min Investment
            </div>
            <strong style={{ fontSize: "0.95rem", display: "block", marginTop: "0.25rem" }}>${(investment.minInvestment / 1000).toFixed(1)}K</strong>
          </div>
          <div className="col-6" style={{ padding: "0.5rem" }}>
            <div className="text-muted" style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase" }}>
              Duration
            </div>
            <strong style={{ fontSize: "0.95rem", display: "block", marginTop: "0.25rem" }}>{investment.duration}M</strong>
          </div>
        </div>

        {/* Status and Stage Badges */}
        <div className="mb-3 d-flex gap-2 flex-wrap">
          <span className={`badge bg-${getStatusBadgeColor(investment.status)}`} style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}>
            {investment.status === "Active" ? "🟢" : investment.status === "Funded" ? "✅" : "⏹️"} {investment.status}
          </span>
          <span
            className="badge"
            style={{
              backgroundColor: getCompanyStageBgColor(investment.companyStage),
              color: "#667eea",
              fontWeight: "600",
              padding: "0.4rem 0.8rem",
              fontSize: "0.8rem",
            }}
          >
            {investment.companyStage}
          </span>
          <span className="badge bg-light text-dark" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}>
            {investment.equity}% equity
          </span>
        </div>

        {/* View Details Button */}
        <Link
          to={`/investment/${investment._id}`}
          className="btn btn-primary btn-sm w-100 mt-auto fw-bold"
          style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", border: "none", padding: "0.6rem", fontSize: "0.9rem" }}
        >
          🔍 View Details
        </Link>
      </div>
    </div>
  );
}

export default InvestmentCard;
