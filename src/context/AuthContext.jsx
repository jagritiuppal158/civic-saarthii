import React, { createContext, useState, useCallback, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('citizen_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signup = useCallback((userData) => {
    // Generate a simple JWT-like token
    const token = btoa(JSON.stringify({ 
      email: userData.email, 
      timestamp: Date.now() 
    }));
    
    const newUser = {
      id: `USER_${Date.now()}`,
      token,
      ecoPoints: 0,
      completedComplaints: 0,
      ...userData
    };
    
    localStorage.setItem('citizen_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback((email, password) => {
    // Mock authentication - in production, verify against backend
    const storedUser = localStorage.getItem('citizen_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === email) {
        setUser(user);
        return user;
      }
    }
    throw new Error('Invalid credentials');
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('citizen_user');
    setUser(null);
  }, []);

  const updateUserProfile = useCallback((updates) => {
    const updatedUser = { ...user, ...updates };
    localStorage.setItem('citizen_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return updatedUser;
  }, [user]);

  const addEcoPoints = useCallback((points) => {
    const updatedUser = {
      ...user,
      ecoPoints: (user.ecoPoints || 0) + points
    };
    localStorage.setItem('citizen_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return updatedUser;
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signup,
      login,
      logout,
      updateUserProfile,
      addEcoPoints,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
