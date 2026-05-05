import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

const AuthContext = createContext(null);

/**
 * AuthProvider component to wrap the app
 */
function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('coinbase_user', null);
  const [token, setToken] = useLocalStorage('coinbase_token', null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const API = import.meta.env.VITE_API_URL;

  // Sign up function - expects name, email, password
  const signUp = useCallback(async (name, email, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');
      
      // Store token and fetch profile
      setToken(data.token);
      const profileRes = await fetch(`${API}/user/profile`, {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      const profileData = await profileRes.json();
      setUser(profileData);
      return { success: true, user: profileData };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [API]);

  // Sign in function - expects email, password
  const signIn = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');
      
      // Store token and fetch profile
      setToken(data.token);
      const profileRes = await fetch(`${API}/user/profile`, {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      const profileData = await profileRes.json();
      setUser(profileData);
      return { success: true, user: profileData };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [API]);

  // Sign out function
  const signOut = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('coinbase_user');
    localStorage.removeItem('coinbase_token');
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }, []);


  // Validate token on mount
  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const response = await fetch(`${API}/user/profile`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (response.ok) {
            const profileData = await response.json();
            setUser(profileData);
          } else {
            setToken(null);
            localStorage.removeItem('coinbase_token');
          }
        } catch (err) {
          setToken(null);
          localStorage.removeItem('coinbase_token');
        }
      }
      setInitialLoading(false);
    };
    initAuth();
  }, [token, API]);

  const value = {
    user,
    token,
    loading,
    initialLoading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Custom hook to use auth context
 */
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export { useAuth, AuthProvider };
