const API_URL = "http://localhost:5000/api";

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

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "API request failed");
    }

    return await response.json();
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
