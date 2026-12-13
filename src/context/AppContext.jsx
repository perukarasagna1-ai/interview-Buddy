import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  subscribeToAuth,
  loginUser,
  signUpUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  getUserInterviews,
  saveInterviewResult,
  updateInterviewEvaluation,
  deleteInterviewById,
} from '../services/storageService';
import { getFirebaseServices } from '../services/firebase';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [interviews, setInterviews] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [toasts, setToasts] = useState([]);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const showToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const refreshInterviews = useCallback(async (activeUser) => {
    if (!activeUser) {
      setInterviews([]);
      setHistoryError('');
      return;
    }
    setHistoryLoading(true);
    setHistoryError('');
    try {
      const list = await getUserInterviews(activeUser);
      setInterviews(list);
    } catch (err) {
      console.error('Failed to load interviews:', err);
      setHistoryError(err.message || 'Unable to load interview history from Firestore.');
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
      refreshInterviews(nextUser);
    });
    return unsubscribe;
  }, [refreshInterviews]);

  const register = async (payload) => {
    const newUser = await signUpUser(payload);
    setUser(newUser);
    await refreshInterviews(newUser);
    showToast(`Welcome to AI Interview Buddy, ${newUser.name}!`, 'success');
    return newUser;
  };

  const login = async (payload) => {
    const loggedIn = await loginUser(payload);
    setUser(loggedIn);
    await refreshInterviews(loggedIn);
    showToast(`Welcome back, ${loggedIn.name}!`, 'success');
    return loggedIn;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setInterviews([]);
    setHistoryError('');
    showToast('You have been logged out.', 'info');
  };

  const updateUserProfileName = async (newName) => {
    if (!user?.uid) throw new Error('You must be logged in to update your profile.');
    const updated = await updateUserProfile(user.uid, { name: newName });
    setUser((prev) => ({
      ...prev,
      name: updated.name || newName,
    }));
    showToast('Profile updated successfully.', 'success');
    return updated;
  };

  const recordInterview = async (resultData) => {
    if (!user) {
      throw new Error('You must be logged in to save interview results to Firestore.');
    }
    const saved = await saveInterviewResult(user, resultData);
    setInterviews((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
    try {
      const profile = await getUserProfile(user.uid);
      if (profile) {
        setUser((prev) => (prev ? { ...prev, totalInterviews: profile.totalInterviews ?? prev.totalInterviews + 1 } : prev));
      }
    } catch {
      setUser((prev) => (prev ? { ...prev, totalInterviews: (prev.totalInterviews || 0) + 1 } : prev));
    }
    return saved;
  };

  const attachEvaluationToInterview = async (interviewId, evaluationData) => {
    if (!user) throw new Error('You must be logged in to update this interview.');
    const updated = await updateInterviewEvaluation(user, interviewId, evaluationData);
    setInterviews((prev) => prev.map((item) => (item.id === interviewId ? updated : item)));
    return updated;
  };

  const removeInterview = async (interviewId) => {
    if (!user) return;
    await deleteInterviewById(user, interviewId);
    setInterviews((prev) => prev.filter((item) => item.id !== interviewId));
    setUser((prev) =>
      prev ? { ...prev, totalInterviews: Math.max(0, (prev.totalInterviews || 1) - 1) } : prev
    );
    showToast('Interview record deleted from Firestore.', 'info');
  };

  const { configured: firebaseConfigured, error: firebaseError } = getFirebaseServices();

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        interviews,
        historyLoading,
        historyError,
        firebaseConfigured,
        firebaseError,
        register,
        login,
        logout,
        updateUserProfileName,
        recordInterview,
        attachEvaluationToInterview,
        removeInterview,
        refreshInterviews,
        showToast,
        settingsOpen,
        setSettingsOpen,
      }}
    >
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
