import React, { useState } from 'react';
import { Button } from './UIComponents';

// Navbar Component - Premium SaaS Style
export const Navbar = ({ isAuthenticated, userName, userRole, onLogout, onMenuToggle }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { label: 'Home', href: '/' },
    { label: 'Startups', href: '/startups' },
    { label: 'Dashboard', href: isAuthenticated ? (userRole === 'investor' ? '/investor-dashboard' : '/startup-dashboard') : '/login' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="text-2xl font-bold">💰</div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
                  Investora
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            {isAuthenticated && (
              <div className="hidden lg:flex items-center space-x-1">
                {navigationLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Notification Bell */}
                <button
                  className="relative p-2 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                  title="Notifications"
                >
                  🔔
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Dropdown */}
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-emerald-50 transition-colors"
                  >
                    <span className="text-lg">👤</span>
                    <span className="text-sm font-medium text-gray-700">{userName}</span>
                    <span className={`text-xs text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900">{userName}</p>
                        <p className="text-xs text-gray-600 mt-0.5 capitalize">{userRole}</p>
                      </div>
                      <div className="px-2 py-2">
                        <a
                          href="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          👤 Profile
                        </a>
                        <a
                          href="/settings"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          ⚙️ Settings
                        </a>
                        <a
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          ❓ Help Center
                        </a>
                        <hr className="my-2 border-gray-100" />
                        <button
                          onClick={onLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          🚪 Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile User Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
                >
                  👤
                </button>
              </>
            ) : (
              <>
                {/* Desktop CTA Buttons */}
                <div className="hidden sm:flex items-center space-x-3">
                  <a href="/login">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </a>
                  <a href="/register">
                    <Button variant="primary" size="sm">
                      Get Started
                    </Button>
                  </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="sm:hidden p-2 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
                >
                  ☰
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && !isAuthenticated && (
          <div className="sm:hidden border-t border-gray-200 bg-gray-50 py-3 px-4 space-y-2">
            <a href="/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 rounded-lg">
              Sign In
            </a>
            <a href="/register" className="block px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
              Get Started
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

// Sidebar Component - Left navigation for dashboards
export const Sidebar = ({ isOpen, currentPage, onNavigate, userRole }) => {
  const menuItems =
    userRole === 'investor'
      ? [
          { id: 'dashboard', icon: '📊', label: 'Dashboard', href: '/investor-dashboard' },
          { id: 'startups', icon: '🚀', label: 'Explore Startups', href: '/startups' },
          { id: 'meetings', icon: '📅', label: 'Meetings', href: '/meetings' },
          { id: 'notifications', icon: '🔔', label: 'Notifications', href: '/notifications' },
          { id: 'analytics', icon: '📈', label: 'Analytics', href: '/analytics' },
          { id: 'portfolio', icon: '💼', label: 'My Portfolio', href: '#' },
          { id: 'messages', icon: '💬', label: 'Messages', href: '/chat' },
          { id: 'profile', icon: '👤', label: 'Profile', href: '/profile' },
        ]
      : [
          { id: 'dashboard', icon: '📊', label: 'Dashboard', href: '/startup-dashboard' },
          { id: 'pitchdeck', icon: '📁', label: 'Pitch Deck', href: '/upload' },
          { id: 'meetings', icon: '📅', label: 'Meetings', href: '/meetings' },
          { id: 'requests', icon: '📬', label: 'Meeting Requests', href: '#' },
          { id: 'investors', icon: '💰', label: 'Investors', href: '#' },
          { id: 'ratings', icon: '⭐', label: 'Ratings', href: '/ratings' },
          { id: 'messages', icon: '💬', label: 'Messages', href: '/chat' },
          { id: 'profile', icon: '👤', label: 'Profile', href: '/profile' },
        ];

  return (
    <aside
      className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } fixed md:static left-0 top-16 md:top-0 w-64 h-[calc(100vh-4rem)] md:h-screen bg-white border-r border-emerald-200 transition-transform duration-300 ease-in-out z-40 overflow-y-auto`}
    >
      <div className="p-4 space-y-2">
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => onNavigate(item.id)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              currentPage === item.id
                ? 'bg-emerald-100 text-emerald-700 font-medium'
                : 'text-gray-700 hover:bg-emerald-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </a>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-emerald-200 bg-emerald-50">
        <p className="text-xs text-gray-500 mb-3">Need help?</p>
        <Button
          variant="outline"
          size="sm"
          className="w-full text-xs justify-center"
        >
          Go to Support
        </Button>
      </div>
    </aside>
  );
};

// DashboardLayout Component - Wrapper for authenticated pages
export const DashboardLayout = ({
  children,
  currentPage,
  onPageChange,
  userRole,
  userName,
  onLogout,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        currentPage={currentPage}
        onNavigate={(page) => {
          onPageChange(page);
          setSidebarOpen(false);
        }}
        userRole={userRole}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar
          isAuthenticated={true}
          userName={userName}
          userRole={userRole}
          onLogout={onLogout}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// Simple Layout for non-authenticated pages
export const SimpleLayout = ({ children }) => {
  const [isClient, setIsClient] = React.useState(false);
  
  React.useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleJoinNow = () => {
    if (isClient) {
      window.location.href = '/register';
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar - Simplified */}
      <nav className="bg-white border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
                💰 Investora
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="/login" className="text-gray-600 hover:text-emerald-700">
                Sign In
              </a>
              <Button 
                variant="primary" 
                size="sm"
                onClick={handleJoinNow}
              >
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <span>💰</span>
                <span>Investora</span>
              </h3>
              <p className="text-sm text-gray-400">
                Connecting founders with investors. Building the future of startup investing.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Discord
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-gray-400 hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; 2024 Investora. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Status
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Support
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                API Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
