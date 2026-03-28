import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function MeetingCalendar() {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1));
  const [meetings, setMeetings] = useState([]);

  const daysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const monthYear = currentDate.toLocaleString("default", { month: "long", year: "numeric" });

  const meetingsByDate = {};
  meetings.forEach((meeting) => {
    const date = new Date(meeting.date).toDateString();
    if (!meetingsByDate[date]) meetingsByDate[date] = [];
    meetingsByDate[date].push(meeting);
  });

  const generateCalendarDays = () => {
    const days = [];
    const firstDay = firstDayOfMonth(currentDate);
    const totalDays = daysInMonth(currentDate);

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Actual days of month
    for (let day = 1; day <= totalDays; day++) {
      days.push(day);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const isCurrentMonth = currentDate.getMonth() === new Date().getMonth();
  const dayWidth = 100 / 7;

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "#ffc107";
      case "approved":
        return "#28a745";
      case "rejected":
        return "#dc3545";
      default:
        return "#667eea";
    }
  };

  return (
    <div className="card shadow-sm" style={{ borderRadius: "1.25rem", border: "none" }}>
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h6 className="fw-bold mb-0">📅 Meeting Calendar</h6>
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
            >
              ←
            </button>
            <span className="px-3 fw-bold">{monthYear}</span>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
            >
              →
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="table-responsive">
          <table className="table table-borderless table-sm" style={{ marginBottom: 0 }}>
            <thead>
              <tr>
                <th className="text-center fw-bold">Sun</th>
                <th className="text-center fw-bold">Mon</th>
                <th className="text-center fw-bold">Tue</th>
                <th className="text-center fw-bold">Wed</th>
                <th className="text-center fw-bold">Thu</th>
                <th className="text-center fw-bold">Fri</th>
                <th className="text-center fw-bold">Sat</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: Math.ceil(calendarDays.length / 7) }).map((_, weekIndex) => (
                <tr key={weekIndex}>
                  {calendarDays.slice(weekIndex * 7, weekIndex * 7 + 7).map((day, dayIndex) => {
                    const dateStr = day
                      ? new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()
                      : null;
                    const dayMeetings = dateStr ? meetingsByDate[dateStr] || [] : [];
                    const hasEvent = dayMeetings.length > 0;

                    return (
                      <td
                        key={dayIndex}
                        className="p-0"
                        style={{
                          height: "100px",
                          border: "1px solid #e0e0e0",
                          backgroundColor: hasEvent ? "#f0f7ff" : "white",
                        }}
                      >
                        {day ? (
                          <div className="p-2 h-100 d-flex flex-column">
                            <div
                              className="fw-bold mb-1"
                              style={{
                                color: isCurrentMonth && day === new Date().getDate() ? "#667eea" : "#333",
                              }}
                            >
                              {day}
                            </div>
                            <div className="flex-grow-1 small" style={{ overflowY: "auto" }}>
                              {dayMeetings.slice(0, 2).map((meeting, idx) => (
                                <div
                                  key={idx}
                                  className="mb-1 px-1 py-0 rounded text-white"
                                  style={{
                                    fontSize: "0.7rem",
                                    backgroundColor: getStatusColor(meeting.status),
                                    overflow: "hidden",
                                    whiteSpace: "nowrap",
                                    textOverflow: "ellipsis",
                                  }}
                                  title={meeting.title}
                                >
                                  {meeting.title}
                                </div>
                              ))}
                              {dayMeetings.length > 2 && (
                                <small className="text-muted">+{dayMeetings.length - 2} more</small>
                              )}
                            </div>
                          </div>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-3 pt-3 border-top">
          <small className="text-muted fw-bold">Status Legend:</small>
          <div className="d-flex gap-3 mt-2 flex-wrap">
            <div className="d-flex align-items-center gap-1">
              <div style={{ width: "10px", height: "10px", backgroundColor: "#ffc107", borderRadius: "2px" }}></div>
              <small>Pending</small>
            </div>
            <div className="d-flex align-items-center gap-1">
              <div style={{ width: "10px", height: "10px", backgroundColor: "#28a745", borderRadius: "2px" }}></div>
              <small>Approved</small>
            </div>
            <div className="d-flex align-items-center gap-1">
              <div style={{ width: "10px", height: "10px", backgroundColor: "#dc3545", borderRadius: "2px" }}></div>
              <small>Rejected</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeetingCalendar;
