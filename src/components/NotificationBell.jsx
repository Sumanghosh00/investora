import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function NotificationBell() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchNotifications = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/notifications/${user.id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (!response.ok) return;

        const data = await response.json();
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      }
    };

    fetchNotifications();
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleMarkAsRead = async (notificationId) => {
    try {
      const response = await fetch(`http://localhost:5001/api/notifications/${notificationId}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.ok) {
        setNotifications((prev) => prev.map((n) => (n._id === notificationId ? { ...n, read: true } : n)));
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleDelete = async (notificationId) => {
    try {
      const response = await fetch(`http://localhost:5001/api/notifications/${notificationId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.ok) {
        setNotifications((prev) => prev.filter((n) => n._id !== notificationId));
      }
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  if (!user) return null;

  return (
    <div className="position-relative">
      <button
        className="btn btn-link text-white position-relative"
        onClick={() => setShowDropdown(!showDropdown)}
        style={{ textDecoration: "none", fontSize: "1.3rem" }}
      >
        🔔
        {unreadCount > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ fontSize: "0.7rem" }}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div
          className="position-absolute end-0 bg-white rounded shadow-lg"
          style={{
            width: "350px",
            maxHeight: "400px",
            overflowY: "auto",
            top: "40px",
            zIndex: 1000,
          }}
        >
          <div className="p-3 border-bottom">
            <h6 className="mb-0 fw-bold">🔔 Notifications {unreadCount > 0 && `(${unreadCount})`}</h6>
          </div>

          {notifications.length === 0 ? (
            <div className="p-3 text-center text-muted">No notifications</div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification._id}
                className={`p-3 border-bottom ${!notification.read ? "bg-light" : ""}`}
                style={{ cursor: "pointer" }}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <p className="mb-1" style={{ fontSize: "0.9rem" }}>
                      {notification.message}
                    </p>
                    <small className="text-muted">
                      {new Date(notification.createdAt).toLocaleString()}
                    </small>
                  </div>
                  <button
                    className="btn btn-sm btn-close"
                    onClick={() => handleDelete(notification._id)}
                  ></button>
                </div>
                {!notification.read && (
                  <button
                    className="btn btn-sm btn-outline-primary mt-2"
                    onClick={() => handleMarkAsRead(notification._id)}
                  >
                    Mark as read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
