import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Sidebar, DashboardLayout, Spinner } from './components/Layout';
import {
  DashboardPage,
  StartupsPage,
  MeetingsPage,
  ProfilePage,
  InvestmentDetailPage,
  LoginPage,
  RegisterPage,
} from './components';
import './index.css';

// Protected Route Wrapper
function ProtectedRoute({ children, isAuthenticated, isLoading }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-light">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return children;
}

// Public Pages (without sidebar)
function PublicLayout({ children }) {
  return (
    <>
      <Navbar user={null} onLogout={() => {}} />
      {children}
    </>
  );
}

// Main App Component
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState({
    name: 'Suman Singh',
    email: 'suman@example.com',
    avatar: null,
    role: 'investor',
  });

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const handleLogin = (credentials) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsAuthenticated(true);
      setUser({
        name: 'Suman Singh',
        email: credentials.email,
        avatar: null,
        role: 'investor',
      });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicLayout>
              <LoginPage />
            </PublicLayout>
          }
        />
        <Route
          path="/register"
          element={
            <PublicLayout>
              <RegisterPage />
            </PublicLayout>
          }
        />

        {/* Protected Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <DashboardPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/startups"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <StartupsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/meetings"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <MeetingsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <ProfilePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/investment/:id"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <InvestmentDetailPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route
          path="/"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            >
              <DashboardLayout user={user} onLogout={handleLogout}>
                <DashboardPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
