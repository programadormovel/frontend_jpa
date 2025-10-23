import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authController } from '@/services/authController';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = authController.getCurrentUser();
    if (userData) {
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem('userAuth', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
    navigate('/');
  };

  const logout = () => {
    authController.logout();
    setUser(null);
    setIsAuthenticated(false);
    navigate('/');
  };

  const requireAuth = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return false;
    }
    return true;
  };

  const requireAdmin = () => {
    if (!isAuthenticated || user?.tipo !== 'Admin') {
      navigate('/dashboard');
      return false;
    }
    return true;
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
    requireAuth,
    requireAdmin
  };
};