import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Avatar } from './UI';

// Navbar Component
export const Navbar = ({ user = null, onLogout = () => {} }) => {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notificationCount = 3;
  const notifications = [
    { id: 1, message: 'New meeting request from Suman', time: '5 min ago', read: false },
    { id: 2, message: 'Your profile was viewed by an investor', time: '2 hours ago', read: false },
    { id: 3, message: 'Investment update: Series B funding', time: '1 day ago', read: true },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="section-container flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-900 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            ℑ
          </div>
          <span className="text-xl font-bold text-primary-900 group-hover:text-primary-700 transition-colors">
            Investora
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/dashboard"
            className="text-neutral-dark text-sm font-medium hover:text-primary-900 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            to="/startups"
            className="text-neutral-dark text-sm font-medium hover:text-primary-900 transition-colors"
          >
            Startups
          </Link>
          <Link
            to="/investments"
            className="text-neutral-dark text-sm font-medium hover:text-primary-900 transition-colors"
          >
            Investments
          </Link>
          <Link
            to="/schedule-meeting"
            className="text-neutral-dark text-sm font-medium hover:text-primary-900 transition-colors"
          >
            Schedule Meeting
          </Link>
        </div>

        {/* Right Side - Notifications & User Menu */}
        <div className="flex items-center gap-4">
          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 text-gray-600 hover:text-primary-900 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-premium border border-gray-200 overflow-hidden animate-slideDown">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="heading-4">Notifications</h3>
                </div>
                <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                        !notif.read ? 'bg-primary-50' : ''
                      }`}
                    >
                      <p className="text-sm font-medium text-neutral-dark">
                        {notif.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <button className="text-sm font-medium text-primary-900 hover:text-primary-950">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Avatar
                name={user?.name || 'User'}
                src={user?.avatar}
                size="sm"
              />
            </button>

            {/* Profile Dropdown */}
            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-premium border border-gray-200 overflow-hidden animate-slideDown">
                <div className="p-4 border-b border-gray-200">
                  <p className="font-medium text-neutral-dark">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
                <div className="py-2">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-neutral-dark hover:bg-gray-50 transition-colors"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 text-sm text-neutral-dark hover:bg-gray-50 transition-colors"
                  >
                    Settings
                  </Link>
                </div>
                <div className="border-t border-gray-200 p-2">
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors rounded"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Sidebar Component
export const Sidebar = ({ collapsed = false, onCollapse }) => {
  const location = useLocation();

  const menuItems = [
    {
      label: 'Dashboard',
      icon: '📊',
      href: '/dashboard',
    },
    {
      label: 'My Startups',
      icon: '🚀',
      href: '/startups',
    },
    {
      label: 'Investments',
      icon: '💰',
      href: '/investments',
    },
    {
      label: 'Meetings',
      icon: '📅',
      href: '/meetings',
    },
    {
      label: 'Messages',
      icon: '💬',
      href: '/messages',
    },
    {
      label: 'Analytics',
      icon: '📈',
      href: '/analytics',
    },
  ];

  const isActive = (href) => location.pathname === href;

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      } pt-20 overflow-y-auto`}
    >
      {/* Collapse Button */}
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={() => onCollapse?.(!collapsed)}
          className="w-full p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Menu Items */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-250 ${
              isActive(item.href)
                ? 'bg-primary-50 text-primary-900 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="text-lg flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <span className="text-sm font-medium">{item.label}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <Link
          to="/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <span className="text-lg">⚙️</span>
          {!collapsed && (
            <span className="text-sm font-medium">Settings</span>
          )}
        </Link>
      </div>
    </aside>
  );
};

// Layout Wrapper Component
export const DashboardLayout = ({ children, user, onLogout }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-neutral-light">
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
      />
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <Navbar user={user} onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Navbar;
