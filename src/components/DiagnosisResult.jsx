import React, { useState, useEffect } from 'react';
import { AlertTriangle, Volume2, Save, RefreshCw, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TRANSLATIONS } from '../data/translations.js';

export function DiagnosisResult({ result, imagePreview, plantPart, onSaveScan, onScanAnother, currentLang, onUpdatePrediction, onOpenChatWithContext, currentUser, onOpenAuth }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [activeTab, setActiveTab] = useState('fungicides'); // 'fungicides', 'organic', 'chemical', 'symptoms', 'prevention'
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const { primaryPrediction, topCandidates, isSpecimenValid, warningMessage, aiPowered } = result;

  useEffect(() => {
    if (primaryPrediction?.isHealthy) {
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch (e) {}
    }
  }, [primaryPrediction]);

  if (!isSpecimenValid || !primaryPrediction) {
    return (
      <div className="glass-panel" style={{ padding: '32px 24px', margin: '20px 0', textAlign: 'center' }}>
        <div style={{
          width: '64px', height: '64px', borderRadius: '50%',
          background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <AlertTriangle size={32} color="#F87171" />
        </div>
        <h3 style={{ fontSize: '1.3rem', color: '#F87171', marginBottom: '8px' }}>
          {warningMessage ? 'Diagnosis Issue' : 'Unclear Specimen Detected'}
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 20px auto' }}>
          {warningMessage || t.nonLeafWarning}
        </p>
        <button onClick={onScanAnother} className="btn-primary">
          <RefreshCw size={18} />
          <span>{t.btnScanAnother}</span>
        </button>
      </div>
    );
  }

  const confidencePct = Math.round(primaryPrediction.confidence * 100);

  const handleAudioReadout = () => {
    if (!('speechSynthesis' in window)) { alert('Speech synthesis is not supported.'); return; }
    if (isSpeaking) { window.speechSynthesis.cancel(); setIsSpeaking(false); return; }
    const text = `Diagnosis: ${primaryPrediction.name} on ${primaryPrediction.crop}. Confidence ${confidencePct} percent. Category: ${primaryPrediction.category}. ${primaryPrediction.description}. Treatment: ${primaryPrediction.chemicalManagement?.[0] || 'Maintain field hygiene.'}`;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(u);
    setIsSpeaking(true);
  };

  const handleSave = () => {
    if (!currentUser) {
      alert('Please log in or sign up to save diagnostics to your farming history.');
      onOpenAuth();
      return;
    }
    onSaveScan({
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      crop: primaryPrediction.crop,
      diseaseName: primaryPrediction.name,
      confidence: confidencePct,
      severity: primaryPrediction.severity,
      category: primaryPrediction.category || 'Disease',
      plantPart: plantPart || 'Leaf',
      image: imagePreview
    });
    setIsSaved(true);
  };

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'Insect Pest': return <span className="badge badge-amber">🐛 Insect Pest</span>;
      case 'Fungal Disease': return <span className="badge badge-red">🍄 Fungal Disease</span>;
      case 'Bacterial Disease': return <span className="badge badge-amber">🧪 Bacterial Disease</span>;
      case 'Viral Disease': return <span className="badge badge-red">🦠 Viral Disease</span>;
      case 'Healthy': return <span className="badge badge-green">🌿 Healthy Specimen</span>;
      default: return <span className="badge badge-green">🌱 Crop Diagnosis</span>;
    }
  };

  const getSeverityBadgeClass = (severity) => {
    switch (severity) {
      case 'None': case 'Low': return 'badge-green';
      case 'Moderate': return 'badge-amber';
      case 'High': case 'Critical': return 'badge-red';
      default: return 'badge-amber';
    }
  };

  const tabStyle = (tabName) => ({
    background: activeTab === tabName ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
    color: activeTab === tabName ? '#34D399' : 'var(--text-muted)',
    border: 'none',
    borderBottom: activeTab === tabName ? '2px solid #34D399' : '2px solid transparent',
    padding: '10px 16px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer'
  });

  return (
    <div className="glass-panel" style={{ padding: '28px 24px', margin: '20px 0' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            {getCategoryBadge(primaryPrediction.category)}
            <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
              Part: {plantPart || 'Leaf'}
            </span>
            {aiPowered ? (
              <span className="badge badge-green" style={{ fontSize: '0.65rem', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #34D399' }}>
                ⚡ AI Vision
              </span>
            ) : (
              <span className="badge badge-amber" style={{ fontSize: '0.65rem' }}>
                ⚠️ Offline Mode
              </span>
            )}
          </div>
          
          <h2 style={{ fontSize: '1.65rem', color: '#FFFFFF', marginTop: '4px' }}>
            {primaryPrediction.name}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--primary-400)', fontWeight: 600 }}>
              {primaryPrediction.crop}
            </span>
            <span style={{ color: 'var(--text-dim)' }}>•</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {primaryPrediction.biologicalName}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className={`badge ${getSeverityBadgeClass(primaryPrediction.severity)}`} style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
            Severity: {primaryPrediction.severity}
          </span>
          <button onClick={handleAudioReadout} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <Volume2 size={16} color={isSpeaking ? '#F59E0B' : '#34D399'} />
            <span>{isSpeaking ? 'Pause Audio' : t.btnListenAudio}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Image & Confidence */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* Specimen Snapshot */}
        <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', maxHeight: '260px' }}>
          {imagePreview && (
            <img src={imagePreview} alt="Analyzed specimen" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          )}
          <div style={{
            position: 'absolute', bottom: '10px', left: '10px',
            background: 'rgba(4, 47, 34, 0.85)', padding: '4px 10px',
            borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: '#34D399', backdropFilter: 'blur(8px)'
          }}>
            Captured Specimen ({plantPart || 'Leaf'})
          </div>
        </div>

        {/* Diagnostic Score Card */}
        <div style={{
          background: 'rgba(6, 78, 59, 0.25)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)', padding: '20px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 600 }}>{t.confidenceScore}</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: confidencePct > 75 ? '#34D399' : '#FBBF24', fontFamily: 'var(--font-heading)' }}>
                {confidencePct}%
              </span>
            </div>

            <div style={{ width: '100%', height: '10px', background: 'rgba(0,0,0,0.5)', borderRadius: '5px', overflow: 'hidden', marginBottom: '14px' }}>
              <div style={{
                width: `${confidencePct}%`, height: '100%',
                background: confidencePct > 75 ? 'linear-gradient(90deg, #059669, #34D399)' : 'linear-gradient(90deg, #D97706, #FBBF24)',
                borderRadius: '5px', transition: 'width 1s ease'
              }} />
            </div>

            <p style={{ color: 'var(--text-main)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              {primaryPrediction.description}
            </p>

            {primaryPrediction.causes && (
              <p style={{ marginTop: '10px', fontSize: '0.82rem', color: '#FBBF24', background: 'rgba(245, 158, 11, 0.1)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
                <strong>Environmental Causes:</strong> {primaryPrediction.causes}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Treatment Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--color-border)', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button onClick={() => setActiveTab('fungicides')} style={tabStyle('fungicides')}>
          💊 Commercial Fungicides
        </button>
        <button onClick={() => setActiveTab('organic')} style={tabStyle('organic')}>
          🌱 Organic & Cultural Actions
        </button>
        <button onClick={() => setActiveTab('chemical')} style={tabStyle('chemical')}>
          🧪 Chemical Treatment
        </button>
        <button onClick={() => setActiveTab('symptoms')} style={tabStyle('symptoms')}>
          📋 Key Symptoms
        </button>
        <button onClick={() => setActiveTab('prevention')} style={tabStyle('prevention')}>
          🛡️ Prevention
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ background: 'rgba(18, 34, 28, 0.6)', borderRadius: 'var(--radius-md)', padding: '18px 20px', marginBottom: '24px' }}>

        {activeTab === 'fungicides' && (
          <div>
            <h4 style={{ fontSize: '1rem', color: '#FBBF24', marginBottom: '10px' }}>
              Commercial Fungicide & Agrochemical Options:
            </h4>

            {primaryPrediction.commercialFungicidesNG && primaryPrediction.commercialFungicidesNG.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {primaryPrediction.commercialFungicidesNG.map((prod, idx) => (
                  <div key={idx} style={{ background: 'rgba(9, 19, 16, 0.8)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: 'var(--radius-sm)', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.92rem' }}>{prod.name}</span>
                      <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>{prod.price}</span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--primary-300)', marginBottom: '4px' }}>
                      <strong>Active Ingredient:</strong> {prod.active}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <strong>Type:</strong> {prod.type} • <strong>Frequency:</strong> {prod.frequency}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                No chemical application required or generic fungicide recommendations. Keep preventive copper spray schedule during continuous rainy season.
              </p>
            )}

            <div style={{ marginTop: '14px', background: 'rgba(6, 78, 59, 0.3)', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-main)' }}>
              💡 <strong>Contact vs Systemic Fungicide Rule:</strong> Contact fungicides stay on the leaf surface for prevention. Systemic fungicides travel internally inside plant tissue to stop active blight rot.
            </div>
          </div>
        )}

        {activeTab === 'organic' && (
          <div>
            <h4 style={{ fontSize: '1rem', color: '#34D399', marginBottom: '10px' }}>Organic & Cultural Management</h4>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              {primaryPrediction.organicManagement?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'chemical' && (
          <div>
            <h4 style={{ fontSize: '1rem', color: '#34D399', marginBottom: '10px' }}>Chemical Treatment Options</h4>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              {primaryPrediction.chemicalManagement?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'symptoms' && (
          <div>
            <h4 style={{ fontSize: '1rem', color: '#34D399', marginBottom: '10px' }}>Diagnostic Symptoms</h4>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              {primaryPrediction.symptoms?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'prevention' && (
          <div>
            <h4 style={{ fontSize: '1rem', color: '#34D399', marginBottom: '10px' }}>Preventive Care</h4>
            <p style={{ color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              {primaryPrediction.preventiveCare || 'Practice crop rotation, use certified seeds, ensure proper plant spacing, and maintain good field hygiene.'}
            </p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <button onClick={onScanAnother} className="btn-secondary">
          <RefreshCw size={18} />
          <span>{t.btnScanAnother}</span>
        </button>

        <button onClick={handleSave} disabled={isSaved} className={isSaved ? 'btn-secondary' : 'btn-primary'} style={{ opacity: isSaved ? 0.7 : 1 }}>
          {isSaved ? <CheckCircle size={18} color="#34D399" /> : <Save size={18} />}
          <span>{isSaved ? 'Saved to History' : t.btnSaveScan}</span>
        </button>
      </div>

    </div>
  );
}
