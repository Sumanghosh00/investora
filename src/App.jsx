import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InvestorDashboard from "./pages/InvestorDashboard";
import StartupDashboard from "./pages/StartupDashboard";
import InvestmentDetail from "./pages/InvestmentDetail";
import Logout from "./pages/Logout";
import InvestorOnboarding from "./pages/InvestorOnboarding";
import StartupOwnerOnboarding from "./pages/StartupOwnerOnboarding";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import Chat from "./pages/Chat";
import InvestmentCalculator from "./pages/InvestmentCalculator";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

// Wrapper component to handle loading state
function AppRoutes() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/investor-onboarding" element={<InvestorOnboarding />} />
        <Route path="/startup-onboarding" element={<StartupOwnerOnboarding />} />
        <Route path="/investor" element={<InvestorDashboard />} />
        <Route path="/startup" element={<StartupDashboard />} />
        <Route path="/investment/:id" element={<InvestmentDetail />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/calculator" element={<InvestmentCalculator />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/chat" element={<Chat />} />
        {/* catch-all 404 route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;