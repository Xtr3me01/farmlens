import React from 'react';
import { History, Trash2, Calendar, Clock, ChevronRight, Leaf } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export function ScanHistory({ scanHistory, onClearHistory, onReopenScan, currentLang }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  if (!scanHistory || scanHistory.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '40px 24px', margin: '24px 0', textAlign: 'center' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'rgba(16, 185, 129, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <History size={32} color="#34D399" />
        </div>
        <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>{t.historyTitle}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '420px', margin: '0 auto' }}>
          {t.emptyHistory}
        </p>
      </div>
    );
  }

  return (
    <div style={{ margin: '24px 0' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem' }}>{t.historyTitle}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Local scan journal stored offline on your device
          </p>
        </div>

        <button onClick={onClearHistory} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem', color: '#F87171' }}>
          <Trash2 size={15} />
          <span>{t.btnClearHistory}</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {scanHistory.map((scan) => (
          <div
            key={scan.id}
            className="glass-panel-interactive"
            onClick={() => onReopenScan(scan)}
            style={{ padding: '16px', display: 'flex', gap: '14px', alignItems: 'center' }}
          >
            {/* Thumbnail */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              background: '#04100C',
              flexShrink: 0
            }}>
              {scan.image ? (
                <img src={scan.image} alt={scan.diseaseName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Leaf size={24} color="#34D399" />
                </div>
              )}
            </div>

            {/* Meta Details */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span className="badge badge-green" style={{ fontSize: '0.65rem', padding: '2px 8px' }}>
                  {scan.crop}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <Calendar size={12} /> {scan.date}
                </span>
              </div>

              <h4 style={{ fontSize: '1rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {scan.diseaseName}
              </h4>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px', fontSize: '0.78rem', color: 'var(--primary-300)' }}>
                <span>Match: {scan.confidence}%</span>
                <span>•</span>
                <span>Severity: {scan.severity}</span>
              </div>
            </div>

            <ChevronRight size={18} color="var(--primary-400)" />
          </div>
        ))}
      </div>

    </div>
  );
}
