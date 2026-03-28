import React, { useState } from 'react';
import { Button, Badge, StarRating } from './UIComponents';

// StartupCard Component - Display startup info in card format
export const StartupCard = ({ startup, onSelect, isSelectable = true }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-lg border border-emerald-200 overflow-hidden hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with Icon */}
      <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 border-b border-emerald-200">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{startup.image}</span>
            <div>
              <h3 className="font-bold text-gray-900">{startup.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{startup.category}</p>
            </div>
          </div>
          {startup.verified && (
            <span className="text-lg" title="Verified">
              ✓
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <p className="text-sm text-gray-600 line-clamp-2">
          {startup.description}
        </p>

        {/* Funding Progress */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600 font-medium">Funding</span>
            <span className="text-xs text-emerald-700 font-semibold">
              {startup.progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all"
              style={{ width: `${startup.progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">{startup.fundingRaised}</span>
            <span className="text-xs text-gray-500">{startup.fundingRequired}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 py-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(startup.rating) ? '★' : '☆'}>
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-900">
            {startup.rating}
          </span>
          <span className="text-xs text-gray-500">({startup.reviews} reviews)</span>
        </div>

        {/* Founder */}
        <div className="flex items-center space-x-2 text-sm">
          <span>{startup.founder.avatar}</span>
          <span className="text-gray-700">{startup.founder.name}</span>
        </div>
      </div>

      {/* Footer - Action */}
      {isSelectable && (
        <div className="p-4 border-t border-emerald-200 bg-gray-50">
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => onSelect && onSelect(startup)}
          >
            View Details
          </Button>
        </div>
      )}
    </div>
  );
};

// ReviewCard Component - Display review/rating
export const ReviewCard = ({ review, isCompact = false }) => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{review.avatar}</span>
          <div>
            <p className="font-semibold text-gray-900">{review.author}</p>
            <p className="text-xs text-gray-500">{review.date}</p>
          </div>
        </div>
        {review.verified && (
          <Badge variant="success" className="text-xs">
            Verified
          </Badge>
        )}
      </div>

      {/* Star Rating */}
      <div className="flex items-center space-x-2 mb-3">
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < review.rating ? '★' : '☆'}>
            </span>
          ))}
        </div>
        <span className="text-sm font-semibold text-gray-900">{review.rating}</span>
      </div>

      {/* Review Text */}
      <p className={`text-gray-700 ${isCompact ? 'line-clamp-2' : ''}`}>
        {review.text}
      </p>
    </div>
  );
};

// ChartCard Component - Wrapper for chart components
export const ChartCard = ({ title, subtitle, children, actionButton }) => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {actionButton && <div>{actionButton}</div>}
      </div>
      <div className="w-full overflow-x-auto">
        {children}
      </div>
    </div>
  );
};

// MeetingCard Component - Display meeting info
export const MeetingCard = ({ meeting, onAction, actionLabel = 'View' }) => {
  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'pending':
        return 'warning';
      case 'rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">{meeting.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{meeting.with}</p>
        </div>
        <Badge variant={getStatusBadgeVariant(meeting.status)}>
          {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-700">
          📅 {new Date(meeting.date).toLocaleDateString()} at {meeting.time}
        </p>
        <p className="text-sm text-gray-700">
          {meeting.mode === 'online' ? '💻 Online' : '📍 ' + meeting.location}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => onAction && onAction(meeting)}
      >
        {actionLabel}
      </Button>
    </div>
  );
};

// NotificationItem Component - Individual notification
export const NotificationItem = ({ notification, onDismiss }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'meeting':
        return '📅';
      case 'investment':
        return '💰';
      case 'chat':
        return '💬';
      case 'rating':
        return '⭐';
      default:
        return '🔔';
    }
  };

  return (
    <div
      className={`flex items-start space-x-3 p-4 rounded-lg border ${
        notification.read
          ? 'bg-gray-50 border-gray-200'
          : 'bg-emerald-50 border-emerald-200'
      }`}
    >
      <span className="text-xl flex-shrink-0">{getTypeIcon(notification.type)}</span>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm ${
          notification.read ? 'text-gray-700' : 'text-gray-900'
        }`}>
          {notification.title}
        </p>
        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
        <p className="text-xs text-gray-500 mt-2">
          {notification.timestamp.toLocaleTimeString()}
        </p>
      </div>
      <button
        onClick={() => onDismiss && onDismiss(notification.id)}
        className="text-gray-400 hover:text-gray-600 flex-shrink-0"
      >
        ✕
      </button>
    </div>
  );
};

// EmptyState Component - For empty lists/sections
export const EmptyState = ({
  icon = '📭',
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <span className="text-5xl mb-4">{icon}</span>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-center mb-6 max-w-sm">{description}</p>
      {actionLabel && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

// LoadingSkeleton Component - Skeleton for loading states
export const LoadingSkeleton = ({ count = 3, type = 'card' }) => {
  const skeletons = Array.from({ length: count });

  if (type === 'card') {
    return (
      <div className="space-y-4">
        {skeletons.map((_, i) => (
          <div
            key={i}
            className="bg-gray-200 rounded-lg h-48 animate-pulse"
          ></div>
        ))}
      </div>
    );
  }

  if (type === 'line') {
    return (
      <div className="space-y-3">
        {skeletons.map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

// ChatBubble Component - For messaging/chat
export const ChatBubble = ({ message, isOwn }) => {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-lg ${
          isOwn
            ? 'bg-emerald-600 text-white rounded-br-none'
            : 'bg-gray-200 text-gray-900 rounded-bl-none'
        }`}
      >
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};

// StatBox Component - For displaying statistics
export const StatBox = ({ label, value, icon, trend, color = 'emerald' }) => {
  return (
    <div
      className={`bg-white rounded-lg border border-${color}-200 p-4 text-center`}
    >
      <span className="text-3xl block mb-2">{icon}</span>
      <p className={`text-2xl font-bold text-${color}-700`}>{value}</p>
      <p className="text-xs text-gray-600 mt-1">{label}</p>
      {trend && (
        <p
          className={`text-xs font-semibold mt-2 ${
            trend > 0 ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {trend > 0 ? '📈' : '📉'} {Math.abs(trend)}%
        </p>
      )}
    </div>
  );
};
