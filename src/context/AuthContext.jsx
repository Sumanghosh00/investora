import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user and token from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      
      // Only restore if both token and user exist and are valid
      if (storedToken && storedUser) {
        const parsedUser = JSON.parse(storedUser);
        // Validate user object has required fields
        if (parsedUser.id && parsedUser.email && parsedUser.role) {
          setToken(storedToken);
          setUser(parsedUser);
        } else {
          // Clear invalid data
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      }
    } catch (error) {
      // If parsing fails, clear corrupted data
      console.error("Error loading auth state:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
  };

  const setAuthData = (userData, tokenData) => {
    const normalizedUser = {
      ...userData,
      _id: userData._id || userData.id || null,
      id: userData.id || userData._id || null,
    };

    setUser(normalizedUser);
    setToken(tokenData);
    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, logout, loading, setAuthData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};