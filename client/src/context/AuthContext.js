import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// In production on Render, API calls go to same domain (no prefix needed)
// In development, proxy in package.json handles it
const API = process.env.REACT_APP_API_URL || '';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      axios.get(`${API}/api/auth/verify`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(() => setIsAuthenticated(true))
        .catch(() => {
          localStorage.removeItem('admin_token');
          setIsAuthenticated(false);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await axios.post(`${API}/api/auth/login`, { email, password });
    localStorage.setItem('admin_token', data.token);
    setIsAuthenticated(true);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
