import React from 'react';
import { Sprout, AlertCircle, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';
import { DISEASE_DATABASE } from '../data/diseaseDatabase.js';

export function StapleCropsNotice({ currentLang, onDiagnoseStaple }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const stapleTargets = [
    DISEASE_DATABASE['Cassava___Cassava_mosaic_disease'],
    DISEASE_DATABASE['Yam___Anthracnose'],
    DISEASE_DATABASE['Rice___Rice_blast']
  ];

  return (
    <div style={{ margin: '24px 0' }}>
      
      {/* Banner */}
      <div className="glass-panel" style={{ padding: '28px 24px', marginBottom: '24px', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Sprout size={28} color="#FBBF24" />
          </div>

          <div>
            <div className="badge badge-gold" style={{ marginBottom: '8px' }}>
              🇳🇬 Nigerian Agricultural Priority
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              {t.staplesTitle}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '720px' }}>
              {t.staplesNotice}
            </p>
          </div>
        </div>
      </div>

      {/* Staple Crop Cards */}
      <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
        Roadmap Diagnostic Guides for Nigeria's Staple Crops:
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {stapleTargets.map((item) => (
          <div key={item.id} className="glass-panel" style={{ padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className="badge badge-gold">
                  {item.crop} Staple
                </span>
                <span className="badge badge-red" style={{ fontSize: '0.7rem' }}>
                  {item.severity} Risk
                </span>
              </div>

              <h4 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '4px' }}>
                {item.name}
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '12px' }}>
                {item.biologicalName}
              </p>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: 1.55, marginBottom: '16px' }}>
                {item.description}
              </p>

              <div style={{ background: 'rgba(6, 78, 59, 0.3)', borderRadius: 'var(--radius-sm)', padding: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.78rem', color: '#34D399', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Primary Symptoms:
                </span>
                <ul style={{ paddingLeft: '16px', fontSize: '0.82rem', color: 'var(--text-main)' }}>
                  {item.symptoms?.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => onDiagnoseStaple(item.id)}
              className="btn-gold"
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.88rem' }}
            >
              <span>Test Diagnostic Engine on {item.crop}</span>
              <ArrowRight size={16} />
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}
