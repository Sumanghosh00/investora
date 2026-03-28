import React, { useState } from "react";
import { Button, Card, Badge } from "./UI";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const DashboardPage = () => {
  const [timeframe, setTimeframe] = useState("month");

  const stats = [
    {
      title: "Total Investments",
      value: "$2.5M",
      change: "+12.5%",
      icon: "💰",
      trend: "up",
    },
    {
      title: "Active Startups",
      value: "24",
      change: "+3",
      icon: "🚀",
      trend: "up",
    },
    {
      title: "Meetings Scheduled",
      value: "12",
      change: "-2",
      icon: "📅",
      trend: "down",
    },
    {
      title: "Portfolio Value",
      value: "$8.9M",
      change: "+18.3%",
      icon: "📈",
      trend: "up",
    },
  ];

  const chartData = [
    { name: "Jan", value: 400, target: 500 },
    { name: "Feb", value: 500, target: 520 },
    { name: "Mar", value: 600, target: 550 },
    { name: "Apr", value: 550, target: 580 },
    { name: "May", value: 700, target: 600 },
    { name: "Jun", value: 750, target: 650 },
  ];

  const pieData = [
    { name: "Tech", value: 40 },
    { name: "Finance", value: 25 },
    { name: "Healthcare", value: 20 },
    { name: "Other", value: 15 },
  ];

  const COLORS = ["#065f46", "#14b8a6", "#34d399", "#d1fae5"];

  const recentActivity = [
    {
      id: 1,
      type: "investment",
      message: "Invested in TechStartup Inc.",
      time: "2 hours ago",
      amount: "+$50K",
    },
    {
      id: 2,
      type: "meeting",
      message: "New meeting request from Suman",
      time: "5 hours ago",
      status: "pending",
    },
    {
      id: 3,
      type: "update",
      message: "Portfolio update: +$200K gain",
      time: "1 day ago",
      change: "+$200K",
    },
  ];

  return (
    <div className="section-container py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="heading-2 mb-2">Welcome back, Investor! 👋</h1>
        <p className="text-gray-600">
          Here&apos;s an overview of your investment portfolio and activities.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <Card key={idx} variant="default">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{stat.icon}</span>
                <Badge variant={stat.trend === "up" ? "success" : "warning"}>
                  {stat.change}
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-2">{stat.title}</p>
              <p className="heading-3">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Line Chart */}
        <Card variant="default" className="lg:col-span-2">
          <div className="p-6 border-b border-gray-200">
            <h3 className="heading-4">Investment Growth</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#065f46"
                  strokeWidth={2}
                  name="Investment"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pie Chart */}
        <Card variant="default">
          <div className="p-6 border-b border-gray-200">
            <h3 className="heading-4">Portfolio Mix</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bar Chart */}
      <Card variant="default" className="mb-8">
        <div className="p-6 border-b border-gray-200">
          <h3 className="heading-4">Monthly Performance</h3>
        </div>
        <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#065f46" name="Returns" />
              <Bar dataKey="target" fill="#14b8a6" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Recent Activity + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card variant="default" className="lg:col-span-2">
          <div className="p-6 border-b border-gray-200">
            <h3 className="heading-4">Recent Activity</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-neutral-dark">
                      {activity.message}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    {activity.amount && (
                      <p className="font-semibold text-green-600">
                        {activity.amount}
                      </p>
                    )}
                    {activity.status && (
                      <Badge variant="warning">{activity.status}</Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="default">
          <div className="p-6 border-b border-gray-200">
            <h3 className="heading-4">Quick Actions</h3>
          </div>
          <div className="p-6 space-y-3">
            <Button variant="primary" className="w-full justify-center">
              New Investment
            </Button>
            <Button variant="secondary" className="w-full justify-center">
              Schedule Meeting
            </Button>
            <Button variant="outline" className="w-full justify-center">
              View Portfolio
            </Button>
            <Button variant="ghost" className="w-full justify-center">
              Download Report
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;