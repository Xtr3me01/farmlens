import React, { useState } from 'react';
import { Search, Filter, BookOpen, AlertTriangle, ShieldCheck, X } from 'lucide-react';
import { DISEASE_DATABASE, CROP_SPECIES_LIST } from '../data/diseaseDatabase.js';

export function DiseaseLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('All Crops');
  const [selectedDiseaseModal, setSelectedDiseaseModal] = useState(null);

  const diseaseList = Object.values(DISEASE_DATABASE);

  const filteredDiseases = diseaseList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.biologicalName.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesCrop = true;
    if (selectedCrop !== 'All Crops') {
      const cleanCrop = selectedCrop.replace(' (Staple Roadmap)', '');
      matchesCrop = item.crop.toLowerCase().includes(cleanCrop.toLowerCase());
    }

    return matchesSearch && matchesCrop;
  });

  return (
    <div style={{ margin: '24px 0' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
          FarmLens Nigerian Crop Disease Library
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
          AI-powered disease reference covering major Nigerian crops. Browse diseases, biological identifiers, symptoms, and organic &amp; chemical treatment plans sourced from FarmPays &amp; agricultural research.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="glass-panel" style={{ padding: '20px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          
          {/* Search Input */}
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by disease name (e.g. Blight, Rust, Mosaic)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(9, 19, 16, 0.8)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 14px 12px 42px',
                color: '#ECFDF5',
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: 'var(--font-body)'
              }}
            />
          </div>

          {/* Crop Filter Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={18} color="var(--primary-400)" />
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              style={{
                background: 'rgba(9, 19, 16, 0.8)',
                color: '#ECFDF5',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                fontSize: '0.9rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              {CROP_SPECIES_LIST.map((crop) => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Grid of Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {filteredDiseases.map((item) => (
          <div
            key={item.id}
            className="glass-panel-interactive"
            onClick={() => setSelectedDiseaseModal(item)}
            style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>
                  {item.crop}
                </span>
                {item.isNigerianPriority && (
                  <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>
                    🇳🇬 Priority
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: '1.15rem', color: '#FFFFFF', marginBottom: '4px' }}>
                {item.name}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '10px' }}>
                {item.biologicalName}
              </p>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {item.description}
              </p>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '10px' }}>
              <span style={{ fontSize: '0.75rem', color: item.isHealthy ? '#34D399' : '#FBBF24', fontWeight: 600 }}>
                {item.isHealthy ? 'Healthy Plant' : `Severity: ${item.severity}`}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--primary-400)', fontWeight: 600 }}>
                View Guide →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Disease Detail Modal */}
      {selectedDiseaseModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto', padding: '28px', position: 'relative' }}>
            
            <button
              onClick={() => setSelectedDiseaseModal(null)}
              style={{
                position: 'absolute',
                right: '16px',
                top: '16px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#FFF',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={18} />
            </button>

            <span className="badge badge-green" style={{ marginBottom: '8px' }}>
              {selectedDiseaseModal.crop}
            </span>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>
              {selectedDiseaseModal.name}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '16px' }}>
              {selectedDiseaseModal.biologicalName}
            </p>

            <p style={{ fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
              {selectedDiseaseModal.description}
            </p>

            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '0.95rem', color: '#34D399', marginBottom: '8px' }}>Organic & Cultural Actions:</h4>
              <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {selectedDiseaseModal.organicManagement?.map((o, idx) => (
                  <li key={idx}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.95rem', color: '#FBBF24', marginBottom: '8px' }}>Chemical / Fungicide Management:</h4>
              <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {selectedDiseaseModal.chemicalManagement?.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
