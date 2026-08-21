import React from 'react';
import { Camera, ShieldCheck, Zap, AlertTriangle, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export function HeroBanner({ onStartScan, onOpenLibrary, currentLang }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div style={{ margin: '24px 0 32px 0' }}>
      <div className="glass-panel" style={{ padding: '32px 28px', position: 'relative', overflow: 'hidden' }}>
        
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '9999px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          color: '#FBBF24',
          fontSize: '0.8rem',
          fontWeight: 600,
          marginBottom: '16px'
        }}>
          <AlertTriangle size={15} color="#FBBF24" />
          <span>{t.extensionNotice}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', lineHeight: 1.2, marginBottom: '14px' }}>
              Instant Crop & Disease Diagnosis in Your Hand
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '24px', maxWidth: '560px' }}>
              Photograph any crop specimen — <strong>Leaves, Fruits/Pods, Stems, or Tubers</strong> — to get an accurate diagnosis, confidence score, organic actions, and chemical treatments.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button onClick={onStartScan} className="btn-primary" style={{ padding: '14px 26px', fontSize: '1rem' }}>
                <Camera size={20} />
                <span>Diagnose Specimen Now</span>
              </button>
              <button onClick={onOpenLibrary} className="btn-secondary" style={{ padding: '14px 22px', fontSize: '0.95rem' }}>
                {t.ctaLibrary}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
            <div style={{
              background: 'rgba(6, 78, 59, 0.3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34D399', fontFamily: 'var(--font-heading)' }}>38</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>{t.statClasses}</div>
            </div>

            <div style={{
              background: 'rgba(6, 78, 59, 0.3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FBBF24', fontFamily: 'var(--font-heading)' }}>4 Parts</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Leaves, Fruits, Stems, Tubers</div>
            </div>

            <div style={{
              background: 'rgba(6, 78, 59, 0.3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              textAlign: 'center',
              gridColumn: 'span 2'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#34D399', fontWeight: 700, fontSize: '0.95rem' }}>
                <ShieldCheck size={18} />
                <span>Feature-Based AI Diagnostic Classifier</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Uses deterministic RGB color histograms & spot density scoring with crop pre-filtering to prevent misdiagnosis.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
