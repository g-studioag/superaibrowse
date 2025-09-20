import React, { createContext, useContext, useState, useEffect } from 'react';
import { register as apiRegister, login as apiLogin } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null); // Optional: store user details
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Optional: You could add a '/users/me' endpoint to get user details
    // For now, we'll just use the token as an indicator of being logged in.
    if (token) {
      // You could decode the token here to get user info if needed
      // For simplicity, we'll just mark loading as false.
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const response = await apiLogin({ email, password });
    localStorage.setItem('token', response.data.token);
    setToken(response.data.token);
  };

  const register = async (name, email, password) => {
    const response = await apiRegister({ name, email, password });
    localStorage.setItem('token', response.data.token);
    setToken(response.data.token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
