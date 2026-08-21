import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, Loader2, Scan } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export function InferenceAnimation({ imagePreview, currentLang }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 350);
    const t2 = setTimeout(() => setStep(3), 750);
    const t3 = setTimeout(() => setStep(4), 1100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const stepsList = [
    { id: 1, text: t.scanningStep1 },
    { id: 2, text: t.scanningStep2 },
    { id: 3, text: t.scanningStep3 },
    { id: 4, text: t.scanningStep4 }
  ];

  return (
    <div className="glass-panel" style={{ padding: '32px 24px', margin: '20px 0', textAlign: 'center' }}>
      
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <Cpu className="spin-slow" size={24} color="#34D399" />
        <h3 style={{ fontSize: '1.25rem' }}>{t.scanningTitle}</h3>
      </div>

      {/* Image Container with Laser Scanner Overlay */}
      <div style={{
        position: 'relative',
        width: '240px',
        height: '240px',
        margin: '0 auto 24px auto',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '2px solid var(--primary-500)',
        boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)'
      }}>
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="Leaf sample"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: '#04100C' }} />
        )}

        {/* Laser Scan Bar */}
        <div className="laser-scanner" />

        {/* Feature Grid Points Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(52, 211, 153, 0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          pointerEvents: 'none'
        }} />
      </div>

      {/* Step Progress Checklist */}
      <div style={{ maxWidth: '440px', margin: '0 auto', textAlign: 'left' }}>
        {stepsList.map((s) => {
          const isDone = step > s.id;
          const isCurrent = step === s.id;

          return (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                background: isCurrent ? 'rgba(6, 78, 59, 0.4)' : 'transparent',
                marginBottom: '6px',
                transition: 'all 0.3s ease'
              }}
            >
              {isDone ? (
                <CheckCircle2 size={18} color="#34D399" />
              ) : isCurrent ? (
                <Loader2 className="spin-slow" size={18} color="#FBBF24" />
              ) : (
                <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--text-dim)' }} />
              )}
              <span style={{
                fontSize: '0.88rem',
                color: isDone ? 'var(--text-main)' : isCurrent ? '#FBBF24' : 'var(--text-muted)',
                fontWeight: isCurrent ? 600 : 400
              }}>
                {s.text}
              </span>
            </div>
          );
        })}
      </div>

    </div>
  );
}
