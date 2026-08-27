import React, { useState } from 'react';
import { Leaf, Sprout, Globe, Bot, Key, Zap, User, LogOut, Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';
import { hasApiKey } from '../utils/geminiVision.js';

export function Navbar({ activeTab, setActiveTab, currentLang, setCurrentLang, onOpenApiSettings, currentUser, onOpenAuth, onLogout }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const aiEnabled = hasApiKey();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(4px)',
            zIndex: 490,
            transition: 'opacity 0.2s'
          }}
        />
      )}

      {/* Sidebar Drawer Container */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: isSidebarOpen ? 0 : '-280px',
          width: '260px',
          height: '100vh',
          background: 'radial-gradient(circle at top, #042F1A 0%, #020C09 100%)',
          borderRight: '1px solid var(--color-border)',
          boxShadow: '4px 0 25px rgba(0, 0, 0, 0.6)',
          zIndex: 500,
          transition: 'left 0.25s ease-in-out',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px 20px'
        }}
      >
        {/* Drawer Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Leaf size={22} color="#34D399" />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF' }}>
              Farm<span style={{ color: '#34D399' }}>Lens</span>
            </span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: 'none',
              color: '#FFF',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Drawer Tabs links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          <button
            onClick={() => { setActiveTab('scan'); setIsSidebarOpen(false); }}
            className={activeTab === 'scan' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '12px 16px', fontSize: '0.9rem', justifyContent: 'flex-start', width: '100%', gap: '10px' }}
          >
            <Leaf size={18} />
            <span>Diagnose Specimen</span>
          </button>

          <button
            onClick={() => { setActiveTab('agent'); setIsSidebarOpen(false); }}
            className={activeTab === 'agent' ? 'btn-gold' : 'btn-secondary'}
            style={{ padding: '12px 16px', fontSize: '0.9rem', justifyContent: 'flex-start', width: '100%', gap: '10px' }}
          >
            <Bot size={18} color={activeTab === 'agent' ? '#FFF' : '#FBBF24'} />
            <span>AI Extension Agent</span>
          </button>

          <button
            onClick={() => { setActiveTab('staples'); setIsSidebarOpen(false); }}
            className={activeTab === 'staples' ? 'btn-gold' : 'btn-secondary'}
            style={{ padding: '12px 16px', fontSize: '0.9rem', justifyContent: 'flex-start', width: '100%', gap: '10px' }}
          >
            <Sprout size={18} />
            <span>{t.navStaples}</span>
          </button>
        </nav>

        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          FarmLens App v1.3.0
        </div>
      </div>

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
          
          {/* Hamburger + Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => setIsSidebarOpen(true)}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                color: '#34D399',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 10px rgba(52, 211, 153, 0.15)',
                transition: 'background 0.2s'
              }}
              title="Open Menu"
            >
              <Menu size={20} />
            </button>

            {/* Brand Logo & Name */}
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
          </div>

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
          {currentUser && (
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
          )}
        </div>

      </div>
    </header>
    </>
  );
}
