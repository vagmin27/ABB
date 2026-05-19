import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('nexus_token') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('nexus_token', token);
      // In a real app, you would decode the JWT here or fetch /api/auth/me
      // Mocking for now based on the plan
      setUser({ id: 'operator1', role: 'Operator' });
    } else {
      localStorage.removeItem('nexus_token');
      setUser(null);
    }
  }, [token]);

  const login = (newToken) => {
    setToken(newToken);
  };

  const logout = () => {
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
