import React, { useState } from 'react';
import { Button, Card, Badge, Avatar } from './UI';

// Meetings Page
export const MeetingsPage = () => {
  const [viewMode, setViewMode] = useState('list');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const meetings = [
    {
      id: 1,
      title: 'Series A Discussion - TechFlow AI',
      investor: 'Sarah Johnson',
      investorRole: 'Venture Capitalist',
      date: '2024-03-25',
      time: '10:00 AM',
      status: 'approved',
      avatar: '😊',
      duration: '30 min',
    },
    {
      id: 2,
      title: 'Mentorship Session - Growth Strategy',
      investor: 'Michael Chen',
      investorRole: 'Angel Investor',
      date: '2024-03-26',
      time: '02:00 PM',
      status: 'pending',
      avatar: '😊',
      duration: '45 min',
    },
    {
      id: 3,
      title: 'Due Diligence - Data Room Access',
      investor: 'Emma Williams',
      investorRole: 'PE Partner',
      date: '2024-03-27',
      time: '11:30 AM',
      status: 'approved',
      avatar: '😊',
      duration: '60 min',
    },
    {
      id: 4,
      title: 'Portfolio Review - Quarterly Update',
      investor: 'David Kumar',
      investorRole: 'Fund Manager',
      date: '2024-03-28',
      time: '03:00 PM',
      status: 'rejected',
      avatar: '😊',
      duration: '20 min',
    },
    {
      id: 5,
      title: 'Follow-up Discussion',
      investor: 'Jessica Brown',
      investorRole: 'Corporate VC',
      date: '2024-03-29',
      time: '09:00 AM',
      status: 'pending',
      avatar: '😊',
      duration: '25 min',
    },
  ];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(selectedDate);
    const firstDay = getFirstDayOfMonth(selectedDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i);
      const hasMeeting = meetings.some((m) =>
        m.date === date.toISOString().split('T')[0]
      );

      days.push(
        <div
          key={i}
          className={`aspect-square rounded-lg p-2 text-center text-sm cursor-pointer transition-all ${
            hasMeeting
              ? 'bg-primary-900 text-white font-semibold hover:bg-primary-950'
              : 'hover:bg-gray-100'
          }`}
        >
          {i}
        </div>
      );
    }

    return days;
  };

  const statusColors = {
    approved: 'success',
    pending: 'warning',
    rejected: 'error',
  };

  return (
    <div className="section-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-2 mb-2">Meetings 📅</h1>
        <p className="text-gray-600">
          Manage and schedule meetings with investors and founders.
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setViewMode('list')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === 'list'
              ? 'bg-primary-900 text-white'
              : 'bg-gray-100 text-neutral-dark hover:bg-gray-200'
          }`}
        >
          List View
        </button>
        <button
          onClick={() => setViewMode('calendar')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === 'calendar'
              ? 'bg-primary-900 text-white'
              : 'bg-gray-100 text-neutral-dark hover:bg-gray-200'
          }`}
        >
          Calendar View
        </button>
      </div>

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <Card key={meeting.id} variant="border" className="group">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <Avatar name={meeting.investor} size="md" />

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="heading-4 mb-1">{meeting.title}</h3>
                        <p className="text-gray-600 text-sm">
                          with {meeting.investor} • {meeting.investorRole}
                        </p>
                      </div>
                      <Badge variant={statusColors[meeting.status]}>
                        {meeting.status.charAt(0).toUpperCase() +
                          meeting.status.slice(1)}
                      </Badge>
                    </div>

                    {/* Date & Time */}
                    <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-200">
                      <div className="text-sm">
                        <span className="text-gray-600">📅 Date: </span>
                        <span className="font-medium text-neutral-dark">
                          {new Date(meeting.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-600">⏰ Time: </span>
                        <span className="font-medium text-neutral-dark">
                          {meeting.time}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-600">⌛ Duration: </span>
                        <span className="font-medium text-neutral-dark">
                          {meeting.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    {meeting.status === 'pending' && (
                      <>
                        <Button variant="primary" size="sm">
                          Accept
                        </Button>
                        <Button variant="outline" size="sm">
                          Decline
                        </Button>
                      </>
                    )}
                    {meeting.status === 'approved' && (
                      <>
                        <Button variant="primary" size="sm">
                          Join Meeting
                        </Button>
                        <Button variant="ghost" size="sm">
                          Reschedule
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-1">
            <Card variant="border">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="heading-4">
                    {selectedDate.toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setSelectedDate(
                          new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1)
                        )
                      }
                      className="p-2 hover:bg-gray-100 rounded"
                    >
                      ←
                    </button>
                    <button
                      onClick={() =>
                        setSelectedDate(
                          new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1)
                        )
                      }
                      className="p-2 hover:bg-gray-100 rounded"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div
                      key={day}
                      className="text-center text-xs font-semibold text-gray-600"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-1">
                  {renderCalendar()}
                </div>
              </div>
            </Card>
          </div>

          {/* Meetings List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="heading-4">Scheduled Meetings</h3>
              <Button variant="primary" size="sm">
                Schedule New
              </Button>
            </div>

            {meetings.map((meeting) => (
              <Card key={meeting.id} variant="border" className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar name={meeting.investor} size="md" />
                  <div className="flex-1">
                    <h4 className="heading-4">{meeting.title}</h4>
                    <p className="text-sm text-gray-600">
                      {meeting.investor} • {meeting.investorRole}
                    </p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-gray-500">
                        📅 {new Date(meeting.date).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-gray-500">⏰ {meeting.time}</span>
                    </div>
                  </div>
                  <Badge variant={statusColors[meeting.status]}>
                    {meeting.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MeetingsPage;
