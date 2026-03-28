const API_URL = "http://localhost:5001/api";

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_URL}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // add token if it exists
  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();
    
    if (!response.ok) {
      const errorMessage = data?.message || data?.error || "API request failed";
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Auth endpoints
export const register = (name, email, password, role, mobileNumber, companyName, jobRole) =>
  apiCall("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, role, mobileNumber, companyName, jobRole }),
  });

export const login = (email, password) =>
  apiCall("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

// User endpoints
export const getProfile = () => apiCall("/user/profile");

export const investorDashboard = () => apiCall("/user/investor");

export const startupDashboard = () => apiCall("/user/startup");

export const updateUserProfile = (profileData) =>
  apiCall("/user/profile", {
    method: "PUT",
    body: JSON.stringify(profileData),
  });

// Investment endpoints
export const listInvestments = () => apiCall("/investments");

export const getInvestmentById = (id) => apiCall(`/investments/${id}`);

export const createInvestment = (investmentData) =>
  apiCall("/investments", {
    method: "POST",
    body: JSON.stringify(investmentData),
  });

export const updateInvestment = (id, investmentData) =>
  apiCall(`/investments/${id}`, {
    method: "PUT",
    body: JSON.stringify(investmentData),
  });

export const deleteInvestment = (id) =>
  apiCall(`/investments/${id}`, {
    method: "DELETE",
  });

export const investInProject = (id, investmentAmount) =>
  apiCall(`/investments/${id}/invest`, {
    method: "POST",
    body: JSON.stringify({ investmentAmount }),
  });

// AI chat endpoint for startup owners
export const sendChatMessage = (message) =>
  apiCall(`/chatbot`, {
    method: "POST",
    body: JSON.stringify({ message }),
  });

// Meetings
export const scheduleMeeting = (meetingData) =>
  apiCall(`/meetings`, {
    method: "POST",
    body: JSON.stringify(meetingData),
  });

export const getMyMeetings = () => apiCall(`/meetings`);

export const updateMeetingStatus = (meetingId, status) =>
  apiCall(`/meetings/${meetingId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

// Recommendations
export const getRecommendations = (investorId) => apiCall(`/recommendations/${investorId}`);

export const updateInvestorInterests = (investorId, interests) =>
  apiCall(`/recommendations/${investorId}/interests`, {
    method: "PUT",
    body: JSON.stringify({ interests }),
  });

// Analytics
export const getInvestorAnalytics = (investorId) => apiCall(`/analytics/investor/${investorId}`);

export const getStartupAnalytics = (startupId) => apiCall(`/analytics/startup/${startupId}`);

// Notifications
export const getNotifications = (userId) => apiCall(`/notifications/${userId}`);

export const getUnreadNotifications = (userId) => apiCall(`/notifications/${userId}/unread`);

export const markNotificationAsRead = (notificationId) =>
  apiCall(`/notifications/${notificationId}/read`, {
    method: "PUT",
  });

export const markAllNotificationsAsRead = (userId) =>
  apiCall(`/notifications/${userId}/read-all`, {
    method: "PUT",
  });

export const deleteNotification = (notificationId) =>
  apiCall(`/notifications/${notificationId}`, {
    method: "DELETE",
  });

// Ratings
export const createRating = (fromUserId, toUserId, rating, review) =>
  apiCall("/ratings", {
    method: "POST",
    body: JSON.stringify({ fromUserId, toUserId, rating, review }),
  });

export const getUserRatings = (userId) => apiCall(`/ratings/${userId}`);

export const getRatingBetweenUsers = (fromUserId, toUserId) =>
  apiCall(`/ratings/${fromUserId}/${toUserId}`);

// File Upload
export const uploadPitchDeck = (startupId, file) => {
  const formData = new FormData();
  formData.append("pitchDeck", file);

  const token = localStorage.getItem("token");
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(`${API_URL}/upload/${startupId}`, {
    method: "POST",
    headers,
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      return response.json();
    })
    .catch((error) => {
      console.error("Upload Error:", error);
      throw error;
    });
};

export const deletePitchDeck = (startupId) =>
  apiCall(`/upload/${startupId}`, {
    method: "DELETE",
  });

// Verification
export const verifyStartup = (startupId) =>
  apiCall(`/verification/${startupId}`, {
    method: "PUT",
  });

export const getVerifiedStartups = () => apiCall("/verification");

export const isStartupVerified = (startupId) => apiCall(`/verification/${startupId}`);
