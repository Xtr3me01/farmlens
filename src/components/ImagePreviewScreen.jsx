import React, { useState } from 'react';
import { Play, RotateCcw, Leaf, Apple, Columns, Layers } from 'lucide-react';

export function ImagePreviewScreen({ imagePreview, onCancel, onDiagnose, currentLang }) {
  const [selectedPart, setSelectedPart] = useState('Leaf');

  const parts = [
    { name: 'Leaf', label: 'Leaves', icon: Leaf },
    { name: 'Fruit', label: 'Fruits/Pods', icon: Apple },
    { name: 'Stem', label: 'Stems/Vines', icon: Columns },
    { name: 'Tuber', label: 'Tubers/Roots', icon: Layers }
  ];

  return (
    <div className="glass-panel" style={{ padding: '28px', margin: '20px 0', textAlign: 'center' }}>
      <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '16px' }}>Specimen Preview</h3>
      
      {/* Image box */}
      <div style={{
        maxWidth: '380px',
        margin: '0 auto 24px auto',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '3px solid #34D399',
        boxShadow: '0 0 20px rgba(52, 211, 153, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(9, 19, 16, 0.9)'
      }}>
        <img
          src={imagePreview}
          alt="Specimen preview"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: '340px',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      </div>

      {/* Plant Part Selection */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 600 }}>
          Which part of the crop are you diagnosing?
        </p>
        <div style={{
          display: 'flex',
          gap: '8px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {parts.map(part => {
            const Icon = part.icon;
            const isSelected = selectedPart === part.name;
            return (
              <button
                key={part.name}
                type="button"
                onClick={() => setSelectedPart(part.name)}
                style={{
                  background: isSelected ? 'rgba(52, 211, 153, 0.2)' : 'rgba(18, 34, 28, 0.6)',
                  border: `1px solid ${isSelected ? '#34D399' : 'var(--color-border)'}`,
                  color: isSelected ? '#34D399' : 'var(--text-muted)',
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 16px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={14} color={isSelected ? '#34D399' : 'var(--text-dim)'} />
                <span>{part.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={onCancel}
          className="btn-secondary"
          style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RotateCcw size={18} />
          <span>Retake / Cancel</span>
        </button>

        <button
          onClick={() => onDiagnose(selectedPart)}
          className="btn-primary"
          style={{ padding: '12px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Play size={18} />
          <span>Begin Diagnosis</span>
        </button>
      </div>
    </div>
  );
}
