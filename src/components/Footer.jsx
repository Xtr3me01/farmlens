import React from 'react';
import { Leaf, Award, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      background: 'rgba(4, 16, 12, 0.9)',
      padding: '36px 0 24px 0',
      marginTop: '60px'
    }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '28px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <Leaf size={20} color="#34D399" />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF' }}>
                Farm<span style={{ color: '#34D399' }}>Lens</span>
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              On-device AI crop disease detection supporting Nigerian smallholder farmers with instant diagnostic guidance, organic actions, and treatment recommendations.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: '#FFFFFF', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={16} color="#FBBF24" />
              Seminar Project Implementation
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              <em>"Development of an AI-Powered Mobile Application for Crop Disease Detection Using Image Processing in Nigeria."</em>
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', color: '#FFFFFF', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="#34D399" />
              Dataset & Attribution
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Powered by Google Gemini AI Vision for real-time crop identification and disease diagnosis.
            </p>
          </div>

        </div>

        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '18px',
          textAlign: 'center',
          fontSize: '0.78rem',
          color: 'var(--text-dim)'
        }}>
          FarmLens is an advisory diagnostic tool designed for first-line crop health support. Always verify critical outbreaks with local agricultural extension officers.
        </div>

      </div>
    </footer>
  );
}
