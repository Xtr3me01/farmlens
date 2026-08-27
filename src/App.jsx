import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { HeroBanner } from './components/HeroBanner.jsx';
import { CameraCapture } from './components/CameraCapture.jsx';
import { InferenceAnimation } from './components/InferenceAnimation.jsx';
import { DiagnosisResult } from './components/DiagnosisResult.jsx';
import { ScanHistory } from './components/ScanHistory.jsx';
import { StapleCropsNotice } from './components/StapleCropsNotice.jsx';
import { AgentChat } from './components/AgentChat.jsx';
import { ApiKeySettings } from './components/ApiKeySettings.jsx';
import { Footer } from './components/Footer.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { ImagePreviewScreen } from './components/ImagePreviewScreen.jsx';
import { classifyLeafImage } from './utils/inferenceEngine.js';

export function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [currentLang, setCurrentLang] = useState('en');
  
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedPlantPart, setSelectedPlantPart] = useState('Leaf');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [showApiSettings, setShowApiSettings] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  
  // Image preview states
  const [showPreview, setShowPreview] = useState(false);
  const [activeSampleKey, setActiveSampleKey] = useState(null);
  const [activeCropFilter, setActiveCropFilter] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('farmlens_scan_history');
      if (saved) {
        setScanHistory(JSON.parse(saved));
      }
      const savedUser = localStorage.getItem('farmlens_user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.warn('Failed to read from LocalStorage:', e);
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('farmlens_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('farmlens_user');
  };

  const handleUpdateUser = async (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('farmlens_user', JSON.stringify(updatedUser));

    try {
      const response = await fetch('https://extendsclass.com/api/json-storage/bin/ffddabf');
      if (response.ok) {
        const data = await response.json();
        const storedUsers = data.users || [];
        const index = storedUsers.findIndex(u => u.email.toLowerCase() === updatedUser.email.toLowerCase());
        if (index !== -1) {
          storedUsers[index] = updatedUser;
          await fetch('https://extendsclass.com/api/json-storage/bin/ffddabf', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Security-key': 'farmlens_auth_secure_9e5c3e7b1a20'
            },
            body: JSON.stringify({ users: storedUsers })
          });
        }
      }
    } catch (e) {
      console.warn('Failed to sync updates to cloud database:', e);
    }
  };

  const handleImageSelected = (dataUrl, sampleKey = null, cropFilter = null, plantPartFilter = 'Leaf') => {
    setSelectedImage(dataUrl);
    setSelectedPlantPart(plantPartFilter || 'Leaf');
    setActiveSampleKey(sampleKey);
    setActiveCropFilter(cropFilter);
    setShowPreview(true);
    setDiagnosisResult(null);
  };

  const handleBeginDiagnosis = async (plantPart) => {
    setSelectedPlantPart(plantPart);
    setShowPreview(false);
    setIsAnalyzing(true);
    setDiagnosisResult(null);

    try {
      const result = await classifyLeafImage(selectedImage, activeSampleKey, activeCropFilter, plantPart);
      setDiagnosisResult(result);
    } catch (err) {
      console.error('Classification error:', err);
      setDiagnosisResult({
        primaryPrediction: null,
        topCandidates: [],
        isSpecimenValid: false,
        warningMessage: 'An unexpected error occurred during analysis. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveScan = (scanRecord) => {
    const updated = [scanRecord, ...scanHistory];
    setScanHistory(updated);
    try {
      localStorage.setItem('farmlens_scan_history', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save scan history to LocalStorage:', e);
    }
  };

  const handleClearHistory = () => {
    setScanHistory([]);
    try {
      localStorage.removeItem('farmlens_scan_history');
    } catch (e) {
      console.warn('Failed to clear history:', e);
    }
  };

  const handleReopenScan = (scan) => {
    setSelectedImage(scan.image);
    setSelectedPlantPart(scan.plantPart || 'Leaf');
    setDiagnosisResult({
      primaryPrediction: {
        id: scan.id,
        crop: scan.crop,
        name: scan.diseaseName,
        confidence: scan.confidence / 100,
        severity: scan.severity,
        isHealthy: scan.severity === 'None',
        biologicalName: `${scan.crop} specimen`,
        description: `Historical scan record saved on ${scan.date} at ${scan.time}.`,
        organicManagement: ['Refer to initial organic recommendations saved for this specimen.'],
        chemicalManagement: ['Refer to initial chemical fungicide instructions saved for this specimen.'],
        symptoms: ['Diagnostic snapshot taken in field.'],
        commercialFungicidesNG: []
      },
      topCandidates: [],
      isSpecimenValid: true
    });
    setActiveTab('scan');
  };

  const resetScan = () => {
    setSelectedImage(null);
    setDiagnosisResult(null);
    setIsAnalyzing(false);
    setShowPreview(false);
    setActiveSampleKey(null);
    setActiveCropFilter(null);
  };

  if (!currentUser) {
    return (
      <AuthModal
        onClose={null}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onOpenApiSettings={() => setShowApiSettings(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main style={{ flex: 1 }}>
        <div className="container">
          
          {activeTab === 'scan' && (
            <>
              {!selectedImage && (
                <HeroBanner
                  onStartScan={() => {
                    const el = document.getElementById('camera-capture-section');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  onOpenLibrary={() => {}}
                  currentLang={currentLang}
                />
              )}

              {!selectedImage && !isAnalyzing && (
                <>
                  <CameraCapture
                    onImageSelected={handleImageSelected}
                    currentLang={currentLang}
                  />
                  <ScanHistory
                    scanHistory={scanHistory}
                    onClearHistory={handleClearHistory}
                    onReopenScan={handleReopenScan}
                    currentLang={currentLang}
                  />
                </>
              )}

              {selectedImage && showPreview && !isAnalyzing && !diagnosisResult && (
                <ImagePreviewScreen
                  imagePreview={selectedImage}
                  onCancel={resetScan}
                  onDiagnose={handleBeginDiagnosis}
                  currentLang={currentLang}
                />
              )}

              {isAnalyzing && (
                <InferenceAnimation
                  imagePreview={selectedImage}
                  currentLang={currentLang}
                />
              )}

              {diagnosisResult && !isAnalyzing && (
                <DiagnosisResult
                  result={diagnosisResult}
                  imagePreview={selectedImage}
                  plantPart={selectedPlantPart}
                  onSaveScan={handleSaveScan}
                  onScanAnother={resetScan}
                  currentLang={currentLang}
                  onUpdatePrediction={(updated) => setDiagnosisResult(updated)}
                  onOpenChatWithContext={() => setActiveTab('agent')}
                  currentUser={currentUser}
                />
              )}
            </>
          )}

          {activeTab === 'agent' && (
            <AgentChat
              activeSpecimen={diagnosisResult}
              currentLang={currentLang}
              onBackToDiagnosis={diagnosisResult ? () => setActiveTab('scan') : null}
            />
          )}



          {activeTab === 'staples' && (
            <StapleCropsNotice
              currentLang={currentLang}
              onDiagnoseStaple={() => setActiveTab('scan')}
            />
          )}

        </div>
      </main>

      {activeTab !== 'agent' && <Footer />}

      {showApiSettings && (
        <ApiKeySettings 
          onClose={() => setShowApiSettings(false)} 
          currentUser={currentUser}
          onUpdateUser={handleUpdateUser}
        />
      )}

    </div>
  );
}
export default App;
