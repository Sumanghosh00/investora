import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

function AnalyticsDashboard() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const endpoint =
          user.role === "investor"
            ? `http://localhost:5001/api/analytics/investor/${user.id}`
            : `http://localhost:5001/api/analytics/startup/${user.id}`;

        const response = await fetch(endpoint, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch analytics");
        }

        const data = await response.json();
        setAnalytics(data);
      } catch (err) {
        setError(err.message);
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [user]);

  if (!analytics || loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const COLORS = ["#667eea", "#764ba2", "#f093fb", "#4facfe", "#00f2fe"];

  const StatCard = ({ title, value, icon, color }) => (
    <div className="col-md-6 col-lg-3 mb-4">
      <div
        className="card shadow-sm h-100"
        style={{
          borderRadius: "1.25rem",
          border: "none",
          borderLeft: `4px solid ${color}`,
        }}
      >
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <small className="text-muted">{title}</small>
              <p className="mb-0 fw-bold" style={{ fontSize: "1.5rem", color }}>
                {value}
              </p>
            </div>
            <div style={{ fontSize: "2rem" }}>{icon}</div>
          </div>
        </div>
      </div>
    </div>
  );

  // Prepare data for pie chart
  const pieData = Object.entries(analytics.categoryBreakdown || {}).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="mt-5">
      <div className="mb-4">
        <h2 className="display-6 fw-bold" style={{ color: "#1a2332" }}>
          📊 {user.role === "investor" ? "Investment" : "Funding"} Analytics
        </h2>
        <p className="text-muted">Dashboard showing your portfolio performance</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Stat Cards */}
      <div className="row mb-5">
        {user.role === "investor" ? (
          <>
            <StatCard
              title="Total Invested"
              value={`$${(analytics.totalInvested / 1000).toFixed(0)}K`}
              icon="💰"
              color="#667eea"
            />
            <StatCard
              title="Startups Funded"
              value={analytics.numberOfStartups}
              icon="🚀"
              color="#764ba2"
            />
            <StatCard
              title="Active Investments"
              value={analytics.activeInvestments}
              icon="📈"
              color="#f093fb"
            />
            <StatCard
              title="Funded Projects"
              value={analytics.fundedProjects}
              icon="✅"
              color="#4facfe"
            />
          </>
        ) : (
          <>
            <StatCard
              title="Total Funding"
              value={`$${(analytics.totalFunding / 1000).toFixed(0)}K`}
              icon="💰"
              color="#667eea"
            />
            <StatCard
              title="Funding Goal"
              value={`$${(analytics.totalGoal / 1000).toFixed(0)}K`}
              icon="🎯"
              color="#764ba2"
            />
            <StatCard
              title="Funding Progress"
              value={`${analytics.fundingProgress}%`}
              icon="📊"
              color="#f093fb"
            />
            <StatCard
              title="Total Investors"
              value={analytics.totalInvestors}
              icon="👥"
              color="#4facfe"
            />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="row">
        {/* Growth Chart */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow-sm" style={{ borderRadius: "1.25rem", border: "none" }}>
            <div className="card-body">
              <h6 className="card-title fw-bold mb-3">Growth Over Time</h6>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analytics.growthData || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="amount" stroke="#667eea" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm" style={{ borderRadius: "1.25rem", border: "none" }}>
            <div className="card-body">
              <h6 className="card-title fw-bold mb-3">By Category</h6>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
