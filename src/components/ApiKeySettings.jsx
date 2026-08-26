import React, { useState, useEffect } from 'react';
import { Key, CheckCircle, AlertCircle, ExternalLink, X, Eye, EyeOff } from 'lucide-react';
import { getApiKey, saveApiKey, hasApiKey } from '../utils/geminiVision.js';

export function ApiKeySettings({ onClose, currentUser, onUpdateUser }) {
  const [apiKey, setApiKeyState] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [hasExistingKey, setHasExistingKey] = useState(false);

  useEffect(() => {
    const existing = getApiKey();
    if (existing) {
      setApiKeyState(existing);
      setHasExistingKey(true);
    }
  }, []);

  const handleSave = () => {
    if (apiKey.trim()) {
      saveApiKey(apiKey.trim());
      if (currentUser && onUpdateUser) {
        onUpdateUser({ ...currentUser, apiKey: apiKey.trim() });
      }
      setSaved(true);
      setHasExistingKey(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleRemove = () => {
    localStorage.removeItem('farmlens_gemini_api_key');
    if (currentUser && onUpdateUser) {
      onUpdateUser({ ...currentUser, apiKey: '' });
    }
    setApiKeyState('');
    setHasExistingKey(false);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 400,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '540px',
        padding: '32px',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute', right: '16px', top: '16px',
            background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFF',
            borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #059669, #064E3B)',
            border: '1px solid #34D399',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Key size={24} color="#34D399" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', margin: 0 }}>AI Vision API Key</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
              Powers real plant identification & disease diagnosis
            </p>
          </div>
        </div>

        {/* Status indicator */}
        <div style={{
          background: hasExistingKey ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)',
          border: `1px solid ${hasExistingKey ? 'rgba(52, 211, 153, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '12px 16px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          {hasExistingKey ? (
            <>
              <CheckCircle size={20} color="#34D399" />
              <div>
                <span style={{ fontSize: '0.9rem', color: '#34D399', fontWeight: 600 }}>
                  AI Vision Enabled ✓
                </span>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                  FarmLens will use Advanced AI Vision to identify any plant species and diagnose diseases from photos.
                </p>
              </div>
            </>
          ) : (
            <>
              <AlertCircle size={20} color="#FBBF24" />
              <div>
                <span style={{ fontSize: '0.9rem', color: '#FBBF24', fontWeight: 600 }}>
                  AI Vision Not Configured
                </span>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                  Add a free AI Vision API key to enable real-time plant identification and diagnosis.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Instructions */}
        <div style={{
          background: 'rgba(6, 78, 59, 0.25)',
          borderRadius: 'var(--radius-md)',
          padding: '14px',
          marginBottom: '20px',
          fontSize: '0.85rem',
          color: 'var(--text-main)',
          lineHeight: 1.6
        }}>
          <strong style={{ color: '#34D399' }}>How to get a free API key (2 minutes):</strong>
          <ol style={{ margin: '8px 0 0 0', paddingLeft: '18px' }}>
            <li>Go to <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style={{ color: '#34D399' }}>aistudio.google.com/apikey</a></li>
            <li>Sign in with your Google account</li>
            <li>Click <strong>"Create API Key"</strong></li>
            <li>Copy the key and paste it below</li>
          </ol>
          <p style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            The free tier gives you 1,500 requests/day — more than enough for crop diagnosis.
          </p>
        </div>

        {/* API Key Input */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
            AI API Key:
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKeyState(e.target.value)}
                placeholder="Paste your API key here..."
                style={{
                  width: '100%',
                  background: 'rgba(9, 19, 16, 0.9)',
                  color: '#ECFDF5',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 40px 10px 14px',
                  fontSize: '0.9rem',
                  outline: 'none',
                  fontFamily: 'monospace'
                }}
              />
              <button
                onClick={() => setShowKey(!showKey)}
                style={{
                  position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
                  padding: '4px'
                }}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          {hasExistingKey && (
            <button onClick={handleRemove} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
              Remove Key
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!apiKey.trim()}
            className="btn-primary"
            style={{ fontSize: '0.85rem', opacity: apiKey.trim() ? 1 : 0.5 }}
          >
            {saved ? (
              <><CheckCircle size={16} /> <span>Saved!</span></>
            ) : (
              <><Key size={16} /> <span>Save API Key</span></>
            )}
          </button>
        </div>

        {/* Privacy note */}
        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '16px', textAlign: 'center' }}>
          🔒 Your API key is stored locally in your browser only. It is never sent to any third-party server.
        </p>
      </div>
    </div>
  );
}
