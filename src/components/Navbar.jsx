import React from 'react';
import { Leaf, History, Sprout, Globe, Bot, Key, Zap, User, LogOut } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';
import { hasApiKey } from '../utils/geminiVision.js';

export function Navbar({ activeTab, setActiveTab, currentLang, setCurrentLang, onOpenApiSettings, currentUser, onOpenAuth, onLogout }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const aiEnabled = hasApiKey();

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(9, 19, 16, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--color-border)',
      padding: '12px 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        
        {/* Brand */}
        <div 
          onClick={() => setActiveTab('scan')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
            border: '1px solid var(--primary-400)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)'
          }}>
            <Leaf size={24} color="#34D399" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF' }}>
                Farm<span style={{ color: '#34D399' }}>Lens</span>
              </span>
              <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>NG 🇳🇬</span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('scan')}
            className={activeTab === 'scan' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            <Leaf size={16} />
            <span>Diagnose Specimen</span>
          </button>

          <button
            onClick={() => setActiveTab('agent')}
            className={activeTab === 'agent' ? 'btn-gold' : 'btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            <Bot size={16} color="#FBBF24" />
            <span>AI Extension Agent</span>
          </button>



          <button
            onClick={() => setActiveTab('staples')}
            className={activeTab === 'staples' ? 'btn-gold' : 'btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            <Sprout size={16} />
            {t.navStaples}
          </button>
        </nav>

        {/* Controls: AI Status, API Key, Language */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          {/* AI Vision Status + Settings Button */}
          <button
            onClick={onOpenApiSettings}
            className={aiEnabled ? 'badge badge-green' : 'badge badge-amber'}
            style={{
              padding: '6px 12px',
              fontSize: '0.72rem',
              cursor: 'pointer',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontWeight: 700
            }}
            title={aiEnabled ? 'AI Vision is active. Click to manage.' : 'Click to configure AI API key for real plant identification.'}
          >
            {aiEnabled ? <Zap size={13} color="#34D399" /> : <Key size={13} color="#FBBF24" />}
            <span>{aiEnabled ? 'AI Vision ON' : 'Setup AI Key'}</span>
          </button>

          {/* Language Selector */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Globe size={16} color="var(--primary-400)" />
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              style={{
                background: 'rgba(18, 34, 28, 0.9)',
                color: '#ECFDF5',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '4px 8px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                outline: 'none'
              }}
            >
              <option value="en">English (EN)</option>
              <option value="ha">Hausa (HA)</option>
              <option value="yo">Yoruba (YO)</option>
              <option value="ig">Igbo (IG)</option>
            </select>
          </div>

          {/* User Auth widget */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(6, 78, 59, 0.2)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '4px 10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <User size={13} color="#34D399" />
                <span style={{ fontSize: '0.8rem', color: '#ECFDF5', fontWeight: 600, maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={currentUser.name}>
                  {currentUser.name.split(' ')[0]}
                </span>
              </div>
              <button
                onClick={onLogout}
                title="Log Out"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#EF4444',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-secondary"
              style={{
                padding: '6px 12px',
                fontSize: '0.72rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                border: 'none'
              }}
            >
              <User size={13} />
              <span>Login / Sign Up</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
