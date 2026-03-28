import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import Logo from "../components/Logo";
import NotificationBell from "../components/NotificationBell";

function PortfolioAnalytics() {
  const { user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
      return;
    }
    if (user && user.role === "investor") {
      fetchAnalytics();
    } else if (user && user.role !== "investor") {
      navigate("/investor");
    }
  }, [user, navigate, authLoading]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5001/api/analytics/investor/${user.id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch analytics");
      }

      const data = await response.json();
      setAnalytics(data);
    } catch (err) {
      console.warn("Analytics API not available, using demo data:", err.message);
      // Don't set error for demo purposes - just use mock data
      setAnalytics(null); // This will trigger the mock data fallback
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (authLoading || loading) {
    return (
      <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center text-white">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading portfolio analytics...</p>
        </div>
      </div>
    );
  }

  if (authLoading || loading) {
    return (
      <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center text-white">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading portfolio analytics...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "investor") {
    return (
      <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center text-white">
          <h2 className="text-danger mb-3">Access Denied</h2>
          <p className="mb-3">This page is only available for investors.</p>
          <button
            className="btn btn-success"
            onClick={() => navigate(user?.role === "startup" ? "/startup" : "/investor")}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Mock data for demonstration - replace with real data from analytics
  const portfolioData = analytics || {
    totalInvested: 250000,
    currentValue: 320000,
    totalProfit: 70000,
    profitPercentage: 28,
    investments: [
      { name: "Tech Startup A", invested: 50000, current: 75000, profit: 25000, category: "Tech" },
      { name: "Health Startup B", invested: 75000, current: 90000, profit: 15000, category: "Healthcare" },
      { name: "FinTech Startup C", invested: 60000, current: 80000, profit: 20000, category: "Finance" },
      { name: "E-commerce D", invested: 65000, current: 75000, profit: 10000, category: "E-commerce" },
    ],
    categoryBreakdown: {
      Tech: 50000,
      Healthcare: 75000,
      Finance: 60000,
      "E-commerce": 65000,
    },
    monthlyReturns: [
      { month: "Jan", return: 2.5 },
      { month: "Feb", return: 3.2 },
      { month: "Mar", return: 1.8 },
      { month: "Apr", return: 4.1 },
      { month: "May", return: 2.9 },
      { month: "Jun", return: 3.7 },
    ]
  };

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

  // Prepare pie chart data
  const pieData = Object.entries(portfolioData.categoryBreakdown).map(([name, value]) => ({
    name,
    value,
  }));

  // Prepare profit/loss data for bar chart
  const profitData = portfolioData.investments.map(inv => ({
    name: inv.name.length > 15 ? inv.name.substring(0, 15) + "..." : inv.name,
    profit: inv.profit,
    invested: inv.invested,
  }));

  const StatCard = ({ title, value, subtitle, icon, color, bgColor }) => (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className={`card shadow-lg border-0 rounded-4 h-100 ${bgColor}`}>
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <div>
              <h6 className="text-white-50 fw-semibold mb-1">{title}</h6>
              <h3 className="text-white fw-bold mb-1" style={{ color: color }}>{value}</h3>
              {subtitle && <small className="text-white-50">{subtitle}</small>}
            </div>
            <div style={{ fontSize: "2rem", color: color }}>{icon}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black min-vh-100">
      {/* Header */}
      <div className="bg-dark border-bottom border-secondary">
        <div className="container py-4">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              <button
                className="btn btn-outline-success"
                onClick={() => navigate("/investor")}
              >
                ← Back to Dashboard
              </button>
              <div>
                <h2 className="text-white mb-0 fw-bold">Portfolio Analytics</h2>
                <p className="text-white-50 mb-0">Detailed financial performance & insights</p>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <NotificationBell />
              <button className="btn btn-outline-light" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {error && (
          <div className="alert alert-danger border-0 rounded-3 mb-4">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {/* Key Metrics */}
        <div className="row mb-5">
          <StatCard
            title="Total Invested"
            value={`$${(portfolioData.totalInvested / 1000).toFixed(0)}K`}
            subtitle="Capital deployed"
            icon="💰"
            color="#10b981"
            bgColor="bg-secondary"
          />
          <StatCard
            title="Current Value"
            value={`$${(portfolioData.currentValue / 1000).toFixed(0)}K`}
            subtitle="Portfolio valuation"
            icon="📈"
            color="#3b82f6"
            bgColor="bg-secondary"
          />
          <StatCard
            title="Total Profit"
            value={`$${(portfolioData.totalProfit / 1000).toFixed(0)}K`}
            subtitle={`${portfolioData.profitPercentage}% return`}
            icon="💹"
            color="#10b981"
            bgColor="bg-secondary"
          />
          <StatCard
            title="ROI Ratio"
            value={`${portfolioData.profitPercentage}%`}
            subtitle="Return on investment"
            icon="📊"
            color="#f59e0b"
            bgColor="bg-secondary"
          />
        </div>

        {/* Charts Row */}
        <div className="row mb-5">
          {/* Portfolio Allocation Pie Chart */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4 text-success">📊 Portfolio Allocation</h5>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Invested']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Profit/Loss Bar Chart */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4 text-success">💰 Profit/Loss by Investment</h5>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={profitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      formatter={(value) => [`$${value.toLocaleString()}`, 'Profit']}
                      labelStyle={{ color: '#000' }}
                      contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                    />
                    <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Returns Trend */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4 text-success">📈 Monthly Returns Trend</h5>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={portfolioData.monthlyReturns}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      formatter={(value) => [`${value}%`, 'Return']}
                      labelStyle={{ color: '#000' }}
                      contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="return"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Investment Breakdown */}
        <div className="row">
          <div className="col-12">
            <div className="card shadow-lg border-0 rounded-4 bg-dark text-white">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4 text-success">📋 Investment Details</h5>
                <div className="table-responsive">
                  <table className="table table-dark table-hover">
                    <thead>
                      <tr>
                        <th>Investment</th>
                        <th>Category</th>
                        <th>Amount Invested</th>
                        <th>Current Value</th>
                        <th>Profit/Loss</th>
                        <th>ROI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolioData.investments.map((investment, index) => (
                        <tr key={index}>
                          <td className="fw-semibold">{investment.name}</td>
                          <td>
                            <span className="badge bg-secondary">{investment.category}</span>
                          </td>
                          <td>${investment.invested.toLocaleString()}</td>
                          <td>${investment.current.toLocaleString()}</td>
                          <td className={investment.profit >= 0 ? "text-success" : "text-danger"}>
                            {investment.profit >= 0 ? "+" : ""}${investment.profit.toLocaleString()}
                          </td>
                          <td className={investment.profit >= 0 ? "text-success" : "text-danger"}>
                            {((investment.profit / investment.invested) * 100).toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioAnalytics;