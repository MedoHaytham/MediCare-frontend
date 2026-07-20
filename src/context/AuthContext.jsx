import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Safe JSON parse helper — returns null on failure instead of throwing
const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('medicare_token') || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On mount, check if there is a stored user
    try {
      const storedUser = localStorage.getItem('medicare_user');
      if (storedUser && token) {
        const parsed = safeParse(storedUser);
        if (parsed) {
          setUser(parsed);
        } else {
          // Corrupted data — clean up
          localStorage.removeItem('medicare_user');
          localStorage.removeItem('medicare_token');
          setToken(null);
        }
      }
    } catch {
      // localStorage access failed — reset
      setUser(null);
      setToken(null);
    }
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('medicare_user', JSON.stringify(userData));
    localStorage.setItem('medicare_token', authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('medicare_user');
    localStorage.removeItem('medicare_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
