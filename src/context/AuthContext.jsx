import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkSession = () => {
      const storedUser = localStorage.getItem('eco_route_user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (!parsedUser.fuelConsumption) parsedUser.fuelConsumption = 8.0;
        setUser(parsedUser);
        loadUserRoutes(parsedUser.id);
      }
      setLoading(false);
    };
    checkSession();
  }, []);

  const loadUserRoutes = (userId) => {
    const allRoutes = JSON.parse(localStorage.getItem('eco_route_saved_routes') || '[]');
    setSavedRoutes(allRoutes.filter(r => r.userId === userId));
  };

  const signup = async (name, email, password, companyName) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Read "database"
        const usersDB = JSON.parse(localStorage.getItem('eco_route_users_db') || '[]');
        
        if (usersDB.some(u => u.email === email)) {
          return reject(new Error('An account with this email already exists.'));
        }

        const newUser = { 
          id: Date.now(), 
          name, 
          email, 
          password, 
          companyName,
          fuelConsumption: 8.0 // Default 8L/100km
        };
        usersDB.push(newUser);
        localStorage.setItem('eco_route_users_db', JSON.stringify(usersDB));
        
        // Log in the new user automatically
        const sessionUser = { 
          id: newUser.id, 
          name, 
          email, 
          companyName,
          fuelConsumption: 8.0
        };
        localStorage.setItem('eco_route_user', JSON.stringify(sessionUser));
        setUser(sessionUser);
        setSavedRoutes([]);
        
        resolve(sessionUser);
      }, 800);
    });
  };

  const login = async (email, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersDB = JSON.parse(localStorage.getItem('eco_route_users_db') || '[]');
        const foundUser = usersDB.find(u => u.email === email && u.password === password);
        
        if (!foundUser) {
          return reject(new Error('Invalid email or password.'));
        }

        const sessionUser = { 
          id: foundUser.id, 
          name: foundUser.name, 
          email: foundUser.email, 
          companyName: foundUser.companyName,
          fuelConsumption: foundUser.fuelConsumption || 8.0
        };
        localStorage.setItem('eco_route_user', JSON.stringify(sessionUser));
        setUser(sessionUser);
        loadUserRoutes(sessionUser.id);
        resolve(sessionUser);
      }, 600);
    });
  };

  const logout = () => {
    localStorage.removeItem('eco_route_user');
    setUser(null);
    setSavedRoutes([]);
  };

  const updateProfile = async (updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const usersDB = JSON.parse(localStorage.getItem('eco_route_users_db') || '[]');
        const userIndex = usersDB.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
          usersDB[userIndex] = { ...usersDB[userIndex], ...updates };
          localStorage.setItem('eco_route_users_db', JSON.stringify(usersDB));
        }

        const updatedUser = { ...user, ...updates };
        localStorage.setItem('eco_route_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        resolve(updatedUser);
      }, 500);
    });
  };

  const saveRoute = async (routeName, routeData) => {
    if (!user) return;
    const allRoutes = JSON.parse(localStorage.getItem('eco_route_saved_routes') || '[]');
    const newRoute = {
      id: Date.now(),
      userId: user.id,
      name: routeName,
      data: routeData,
      createdAt: new Date().toISOString()
    };
    allRoutes.push(newRoute);
    localStorage.setItem('eco_route_saved_routes', JSON.stringify(allRoutes));
    setSavedRoutes(allRoutes.filter(r => r.userId === user.id));
  };

  const deleteRoute = async (routeId) => {
    if (!user) return;
    let allRoutes = JSON.parse(localStorage.getItem('eco_route_saved_routes') || '[]');
    allRoutes = allRoutes.filter(r => r.id !== routeId);
    localStorage.setItem('eco_route_saved_routes', JSON.stringify(allRoutes));
    setSavedRoutes(allRoutes.filter(r => r.userId === user.id));
  };

  const value = {
    user,
    savedRoutes,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    saveRoute,
    deleteRoute
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
