import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, RefreshCw, AlertCircle, CheckCircle, Image as ImageIcon, Sparkles, Filter, Apple } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';
import { CROP_SPECIES_LIST, PLANT_PARTS_LIST } from '../data/diseaseDatabase.js';

export function CameraCapture({ onImageSelected, currentLang }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');
  const [cameraError, setCameraError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [selectedCrop, setSelectedCrop] = useState('Auto-Detect Crop');
  const [selectedPlantPart, setSelectedPlantPart] = useState('Leaf');

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const startCameraStream = async () => {
    setCameraError(null);
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        stopCameraStream();
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError('Camera access unavailable. Upload a photo or select a specimen sample below.');
      setIsCameraActive(false);
    }
  };

  const stopCameraStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCameraStream();
    onImageSelected(dataUrl, null, selectedCrop, selectedPlantPart);
  };

  const toggleCameraFacing = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
    setTimeout(startCameraStream, 200);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      onImageSelected(event.target.result, null, selectedCrop, selectedPlantPart);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        onImageSelected(event.target.result, null, selectedCrop, selectedPlantPart);
      };
      reader.readAsDataURL(file);
    }
  };

  // Expanded sample presets for all Nigerian crops (Yam, Cassava, Rice, Cowpea, Cocoa, Tomato, Maize, Pepper)
  const SAMPLE_PRESETS = [
    { label: 'Yam Anthracnose (Dieback)', key: 'Yam___Anthracnose', color: '#D97706', crop: 'Yam', part: 'Leaf' },
    { label: 'Cassava Mosaic Virus', key: 'Cassava___Cassava_mosaic_disease', color: '#F59E0B', crop: 'Cassava', part: 'Leaf' },
    { label: 'Rice Blast Spindle Spot', key: 'Rice___Rice_blast', color: '#EF4444', crop: 'Rice', part: 'Leaf' },
    { label: 'Cowpea Maruca Pod Borer', key: 'Cowpea___Maruca_pod_borer', color: '#F59E0B', crop: 'Cowpea (Beans)', part: 'Fruit / Pod' },
    { label: 'Cocoa Black Pod Rot', key: 'Cocoa___Black_pod_disease', color: '#EF4444', crop: 'Cocoa', part: 'Fruit / Pod' },
    { label: 'Tomato Late Blight Fruit', key: 'Tomato___Late_blight', color: '#EF4444', crop: 'Tomato', part: 'Fruit / Pod' },
    { label: 'Maize Fall Armyworm', key: 'Corn_(maize)___Fall_armyworm', color: '#EF4444', crop: 'Corn (Maize)', part: 'Leaf' },
    { label: 'Pepper Bacterial Spot', key: 'Pepper,_bell___Bacterial_spot', color: '#F59E0B', crop: 'Pepper (bell)', part: 'Fruit / Pod' }
  ];

  const handleSelectSample = (sample) => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#091310';
    ctx.fillRect(0, 0, 256, 256);

    if (sample.part === 'Fruit / Pod') {
      ctx.beginPath();
      ctx.arc(128, 128, 75, 0, 2 * Math.PI);
      ctx.fillStyle = sample.key.includes('healthy') ? '#EF4444' : '#B45309';
      ctx.fill();
    } else if (sample.part === 'Tuber / Root') {
      ctx.beginPath();
      ctx.ellipse(128, 128, 85, 55, Math.PI / 4, 0, 2 * Math.PI);
      ctx.fillStyle = '#78350F';
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(128, 128, 70, 110, Math.PI / 6, 0, 2 * Math.PI);
      ctx.fillStyle = sample.key.includes('healthy') ? '#10B981' : '#059669';
      ctx.fill();
    }

    const dataUrl = canvas.toDataURL('image/jpeg');
    onImageSelected(dataUrl, sample.key, sample.crop, sample.part);
  };

  return (
    <div id="camera-capture-section" className="glass-panel" style={{ padding: '24px', margin: '16px 0' }}>
      
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '6px' }}>{t.cameraTitle}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '540px', margin: '0 auto' }}>
          Diagnose any Nigerian crop specimen (Yam, Cassava, Rice, Cowpea, Cocoa, Maize, Tomato, Pepper, Potato, etc.).
        </p>
      </div>

      {/* Target Crop & Plant Part Pre-Selectors */}
      <div style={{
        background: 'rgba(6, 78, 59, 0.25)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 18px',
        marginBottom: '20px',
        display: 'flex',
        gap: '14px',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        
        {/* Plant Part Selection */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 220px' }}>
          <Apple size={18} color="var(--primary-400)" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap' }}>
            Plant Part:
          </span>
          <select
            value={selectedPlantPart}
            onChange={(e) => setSelectedPlantPart(e.target.value)}
            style={{
              flex: 1,
              background: 'rgba(9, 19, 16, 0.9)',
              color: '#ECFDF5',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '6px 10px',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {PLANT_PARTS_LIST.map((part) => (
              <option key={part} value={part}>{part}</option>
            ))}
          </select>
        </div>

        {/* Target Crop Filter Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 260px' }}>
          <Filter size={18} color="#FBBF24" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap' }}>
            Crop Species:
          </span>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            style={{
              flex: 1,
              background: 'rgba(9, 19, 16, 0.9)',
              color: '#ECFDF5',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '6px 10px',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="Auto-Detect Crop">✨ Auto-Detect (Search All 50+ Diseases)</option>
            {CROP_SPECIES_LIST.filter(c => c !== 'All Crops').map((crop) => (
              <option key={crop} value={crop}>{crop}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Main Viewfinder / Upload Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxHeight: '380px',
        height: '320px',
        borderRadius: 'var(--radius-lg)',
        background: '#04100C',
        border: dragActive ? '2px dashed var(--primary-400)' : '1px solid var(--color-border)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px'
      }}
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      >

        <video
          ref={videoRef}
          playsInline
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: isCameraActive ? 'block' : 'none'
          }}
        />

        {isCameraActive && (
          <div style={{
            position: 'absolute',
            inset: '30px',
            border: '2px dashed var(--primary-400)',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.45)',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{
              background: 'rgba(4, 47, 34, 0.85)',
              color: 'var(--primary-300)',
              padding: '4px 14px',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: 600
            }}>
              Align {selectedPlantPart} Inside Frame
            </span>
          </div>
        )}

        {!isCameraActive && (
          <div style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(52, 211, 153, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px auto'
            }}>
              <Camera size={32} color="#34D399" />
            </div>

            <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>
              Drag & Drop Crop Specimen Photo Here
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
              Yam, Cassava, Rice, Cowpea, Cocoa, Tomato, Maize, Pepper, Potato, etc.
            </p>

            {cameraError && (
              <div style={{
                color: '#F87171',
                fontSize: '0.8rem',
                background: 'rgba(239, 68, 68, 0.15)',
                padding: '8px 14px',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <AlertCircle size={15} />
                <span>{cameraError}</span>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
        {!isCameraActive ? (
          <button onClick={startCameraStream} className="btn-primary">
            <Camera size={18} />
            <span>Open Live Camera</span>
          </button>
        ) : (
          <>
            <button onClick={capturePhoto} className="btn-gold" style={{ padding: '12px 28px' }}>
              <Camera size={20} />
              <span>{t.btnTakePhoto}</span>
            </button>
            <button onClick={toggleCameraFacing} className="btn-secondary">
              <RefreshCw size={18} />
              <span>{t.btnSwitchCamera}</span>
            </button>
          </>
        )}

        <label className="btn-secondary" style={{ cursor: 'pointer' }}>
          <Upload size={18} />
          <span>{t.btnUploadFile}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Quick Specimen Presets */}
      <div style={{
        borderTop: '1px solid var(--color-border)',
        paddingTop: '18px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={16} color="#FBBF24" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
            Test diagnostic engine on Nigerian staple crop specimens:
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
          {SAMPLE_PRESETS.map((sample) => (
            <button
              key={sample.key + sample.part}
              onClick={() => handleSelectSample(sample)}
              style={{
                background: 'rgba(18, 34, 28, 0.9)',
                border: `1px solid ${sample.color}55`,
                borderRadius: 'var(--radius-md)',
                padding: '8px 12px',
                color: '#ECFDF5',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: sample.color }} />
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
