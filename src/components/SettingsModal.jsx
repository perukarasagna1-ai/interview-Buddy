import React, { useState } from 'react';
import { X, Sparkles, Database, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAISettings, saveAISettings } from '../services/storageService';
import { getSavedFirebaseConfig, saveFirebaseConfig } from '../services/firebase';

export default function SettingsModal() {
  const { settingsOpen, setSettingsOpen, showToast, firebaseConfigured } = useApp();
  const initialAI = getAISettings();
  const initialFb = getSavedFirebaseConfig() || {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  };

  const [provider, setProvider] = useState(initialAI.provider);
  const [geminiApiKey, setGeminiApiKey] = useState(initialAI.geminiApiKey);
  const [openaiApiKey, setOpenaiApiKey] = useState(initialAI.openaiApiKey);
  const [fbConfig, setFbConfig] = useState(initialFb);
  const [fbSnippet, setFbSnippet] = useState('');
  const [tab, setTab] = useState(firebaseConfigured ? 'ai' : 'firebase');

  if (!settingsOpen) return null;

  const handleParseSnippet = (raw) => {
    setFbSnippet(raw);
    const extract = (key) => {
      const match = raw.match(new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`));
      return match ? match[1].trim() : '';
    };
    const parsed = {
      apiKey: extract('apiKey'),
      authDomain: extract('authDomain'),
      projectId: extract('projectId'),
      storageBucket: extract('storageBucket'),
      messagingSenderId: extract('messagingSenderId'),
      appId: extract('appId'),
    };
    if (parsed.apiKey || parsed.projectId || parsed.appId) {
      setFbConfig((prev) => ({
        apiKey: parsed.apiKey || prev.apiKey,
        authDomain: parsed.authDomain || prev.authDomain,
        projectId: parsed.projectId || prev.projectId,
        storageBucket: parsed.storageBucket || prev.storageBucket,
        messagingSenderId: parsed.messagingSenderId || prev.messagingSenderId,
        appId: parsed.appId || prev.appId,
      }));
    }
  };

  const handleSaveAI = (e) => {
    e.preventDefault();
    if (provider === 'gemini' && !geminiApiKey.trim()) {
      showToast('Please enter a valid Gemini API key.', 'error');
      return;
    }
    if (provider === 'openai' && !openaiApiKey.trim()) {
      showToast('Please enter a valid OpenAI API key.', 'error');
      return;
    }
    saveAISettings({ provider, geminiApiKey, openaiApiKey });
    showToast('AI evaluation settings saved!', 'success');
    setSettingsOpen(false);
  };

  const handleSaveFirebase = (e) => {
    e.preventDefault();
    if (!fbConfig.apiKey.trim() || !fbConfig.projectId.trim() || !fbConfig.appId.trim()) {
      showToast('Please enter API Key, Project ID, and App ID from your Firebase web app.', 'error');
      return;
    }
    saveFirebaseConfig(fbConfig);
    showToast('Firebase configuration saved. Reloading app...', 'success');
    setTimeout(() => window.location.reload(), 650);
  };

  const hasLiveAI =
    (provider === 'gemini' && Boolean(geminiApiKey.trim())) ||
    (provider === 'openai' && Boolean(openaiApiKey.trim()));

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="modal-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h2 id="settings-title" style={{ fontSize: '1.3rem' }}>Firebase & AI Setup</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--slate-500)' }}>
              Connect your Firebase &quot;Interview&quot; project and AI evaluator API key.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close setup modal"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button
            type="button"
            className={`btn btn-sm ${tab === 'firebase' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab('firebase')}
          >
            <Database size={15} /> Firebase Config
          </button>
          <button
            type="button"
            className={`btn btn-sm ${tab === 'ai' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab('ai')}
          >
            <Sparkles size={15} /> AI Evaluator
          </button>
        </div>

        {tab === 'ai' ? (
          <form onSubmit={handleSaveAI}>
            <div className={`alert ${hasLiveAI ? 'alert-success' : 'alert-error'}`}>
              {hasLiveAI ? (
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              <span>
                {hasLiveAI
                  ? `Connected: Live ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} AI evaluation is active.`
                  : 'AI Evaluator is not configured. Add a Gemini or OpenAI API key to score and analyze interview answers.'}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ai-provider">AI Provider</label>
              <select
                id="ai-provider"
                className="form-select"
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
              >
                <option value="gemini">Google Gemini (gemini-2.0-flash)</option>
                <option value="openai">OpenAI (gpt-4o-mini)</option>
              </select>
            </div>

            {provider === 'gemini' ? (
              <div className="form-group">
                <label className="form-label" htmlFor="gemini-key">Gemini API Key</label>
                <input
                  id="gemini-key"
                  type="password"
                  className="form-input"
                  placeholder="AIza..."
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                />
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label" htmlFor="openai-key">OpenAI API Key</label>
                <input
                  id="openai-key"
                  type="password"
                  className="form-input"
                  placeholder="sk-..."
                  value={openaiApiKey}
                  onChange={(e) => setOpenaiApiKey(e.target.value)}
                />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-outline" onClick={() => setSettingsOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save AI Settings
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSaveFirebase}>
            <div className={`alert ${firebaseConfigured ? 'alert-success' : 'alert-error'}`}>
              {firebaseConfigured ? (
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              <span>
                {firebaseConfigured
                  ? 'Firebase Auth & Cloud Firestore are connected.'
                  : 'Firebase is not connected yet. Paste your Web App config from Firebase Console → Project Settings.'}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="fb-snippet">
                Quick Paste Firebase Config Snippet (Optional)
              </label>
              <textarea
                id="fb-snippet"
                className="form-textarea"
                rows={3}
                value={fbSnippet}
                onChange={(e) => handleParseSnippet(e.target.value)}
                placeholder={`Paste your const firebaseConfig = { apiKey: "...", projectId: "...", ... } block here to auto-fill below`}
                style={{ fontSize: '0.82rem' }}
              />
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">API Key *</label>
                <input
                  className="form-input"
                  value={fbConfig.apiKey}
                  onChange={(e) => setFbConfig({ ...fbConfig, apiKey: e.target.value })}
                  placeholder="AIzaSy..."
                />
              </div>
              <div className="form-group">
                <label className="form-label">Project ID *</label>
                <input
                  className="form-input"
                  value={fbConfig.projectId}
                  onChange={(e) => setFbConfig({ ...fbConfig, projectId: e.target.value })}
                  placeholder="interview-xxxxx"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Auth Domain</label>
                <input
                  className="form-input"
                  value={fbConfig.authDomain}
                  onChange={(e) => setFbConfig({ ...fbConfig, authDomain: e.target.value })}
                  placeholder="interview-xxxxx.firebaseapp.com"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Storage Bucket</label>
                <input
                  className="form-input"
                  value={fbConfig.storageBucket}
                  onChange={(e) => setFbConfig({ ...fbConfig, storageBucket: e.target.value })}
                  placeholder="interview-xxxxx.firebasestorage.app"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Messaging Sender ID</label>
                <input
                  className="form-input"
                  value={fbConfig.messagingSenderId}
                  onChange={(e) => setFbConfig({ ...fbConfig, messagingSenderId: e.target.value })}
                  placeholder="1234567890"
                />
              </div>
              <div className="form-group">
                <label className="form-label">App ID *</label>
                <input
                  className="form-input"
                  value={fbConfig.appId}
                  onChange={(e) => setFbConfig({ ...fbConfig, appId: e.target.value })}
                  placeholder="1:123:web:abc"
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
              <button type="button" className="btn btn-outline" onClick={() => setSettingsOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save & Connect Firebase
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
