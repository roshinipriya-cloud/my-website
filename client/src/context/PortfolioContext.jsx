import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultPortfolioData } from '../defaultData.js';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(defaultPortfolioData);
  const [draftData, setDraftData] = useState(defaultPortfolioData);
  const [isLivePreview, setIsLivePreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auth state
  const [token, setToken] = useState(() => localStorage.getItem('portfolio-admin-token') || null);
  const [user, setUser] = useState(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Fetch portfolio data from server
  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/portfolio');
      if (!res.ok) {
        throw new Error(`Failed to load data: ${res.statusText}`);
      }
      const json = await res.json();
      if (json && json.data) {
        setData(json.data);
        setDraftData(json.data);
      }
    } catch (err) {
      console.warn('Backend not reachable or error fetching portfolio, using default seed data:', err);
      setData(defaultPortfolioData);
      setDraftData(defaultPortfolioData);
    } finally {
      setLoading(false);
    }
  };

  // Verify auth token on initial load
  useEffect(() => {
    fetchPortfolio();
    if (token) {
      fetch('/api/auth/verify', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(result => {
          if (result.success) {
            setUser(result.user);
          } else {
            // Token expired or invalid
            setToken(null);
            setUser(null);
            localStorage.removeItem('portfolio-admin-token');
          }
        })
        .catch(() => {
          setToken(null);
          setUser(null);
          localStorage.removeItem('portfolio-admin-token');
        });
    }
  }, []);

  // Login handler
  const login = async (username, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const resData = await res.json();

      if (!res.ok) {
        return {
          success: false,
          error: resData.error || 'Login failed',
          locked: !!resData.locked,
          retryAfterSeconds: resData.retryAfterSeconds,
          remainingAttempts: resData.remainingAttempts
        };
      }

      setToken(resData.token);
      setUser(resData.user);
      localStorage.setItem('portfolio-admin-token', resData.token);
      setDraftData(data); // Sync draft with current data
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Network error connecting to authentication server.' };
    }
  };

  // Logout handler
  const logout = async () => {
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (err) {
        console.warn('Logout notification failed:', err);
      }
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('portfolio-admin-token');
    setIsLivePreview(false);
  };

  // Change password handler
  const changePassword = async (currentPassword, newPassword) => {
    if (!token) return { success: false, error: 'Unauthorized' };
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Failed to change password' };
      }
      return { success: true, message: resData.message };
    } catch (err) {
      return { success: false, error: 'Network error while changing password' };
    }
  };

  // Save changes
  const savePortfolio = async (updatedData) => {
    if (!token) return { success: false, error: 'Not authenticated. Please log in.' };
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Failed to save changes' };
      }
      setData(resData.data);
      setDraftData(resData.data);
      setIsLivePreview(false);
      return { success: true, message: resData.message };
    } catch (err) {
      return { success: false, error: 'Network error saving portfolio changes' };
    }
  };

  // Reset to default
  const resetPortfolio = async () => {
    if (!token) return { success: false, error: 'Not authenticated' };
    try {
      const res = await fetch('/api/portfolio/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Failed to reset portfolio' };
      }
      setData(resData.data);
      setDraftData(resData.data);
      setIsLivePreview(false);
      return { success: true, message: resData.message };
    } catch (err) {
      return { success: false, error: 'Network error during reset' };
    }
  };

  // Export JSON backup
  const exportPortfolioJSON = () => {
    const exportData = isLivePreview ? draftData : data;
    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `roshinipriya-portfolio-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Import JSON backup
  const importPortfolioJSON = async (importedObj) => {
    if (!token) return { success: false, error: 'Not authenticated' };
    try {
      const res = await fetch('/api/portfolio/import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(importedObj)
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Failed to import JSON' };
      }
      setData(resData.data);
      setDraftData(resData.data);
      setIsLivePreview(false);
      return { success: true, message: resData.message };
    } catch (err) {
      return { success: false, error: 'Failed to import JSON file' };
    }
  };

  // Effective data to display on public view
  const activeData = isLivePreview ? draftData : data;

  return (
    <PortfolioContext.Provider
      value={{
        data: activeData,
        actualData: data,
        draftData,
        setDraftData,
        isLivePreview,
        setIsLivePreview,
        loading,
        error,
        token,
        user,
        isAuthenticated: !!token && !!user,
        isAdminModalOpen,
        setIsAdminModalOpen,
        login,
        logout,
        changePassword,
        savePortfolio,
        resetPortfolio,
        exportPortfolioJSON,
        importPortfolioJSON,
        fetchPortfolio
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
