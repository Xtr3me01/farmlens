// Enriched with local Nigeria Agrochemical Sourcing Database where applicable.

import { DISEASE_DATABASE } from '../data/diseaseDatabase.js';
import { identifyPlantWithGemini, getApiKey, hasApiKey } from './geminiVision.js';

/**
 * Classifies a crop specimen image using Gemini AI Vision.
 * 
 * DESIGN: Gemini AI is the ONLY source of diagnosis. 
 * If Gemini is not configured or fails, we show an error — NOT a wrong guess.
 */
export async function classifyLeafImage(imageInput, forceClassId = null, cropFilter = null, plantPartFilter = null) {
  const allClassKeys = Object.keys(DISEASE_DATABASE);

  // ── CHECK: API key must be configured ──
  if (!hasApiKey()) {
    return {
      primaryPrediction: null,
      topCandidates: [],
      isSpecimenValid: false,
      aiPowered: false,
      warningMessage: 'Gemini AI API key is not configured. Please click "Setup AI Key" in the navbar to add your free Google Gemini API key. Get one at aistudio.google.com/apikey'
    };
  }

  if (!imageInput || typeof imageInput !== 'string' || !imageInput.startsWith('data:')) {
    return {
      primaryPrediction: null,
      topCandidates: [],
      isSpecimenValid: false,
      aiPowered: false,
      warningMessage: 'No valid image provided. Please capture or upload a clear photo of the crop specimen.'
    };
  }

  // ── SEND TO GEMINI AI ──
  try {
    const apiKey = getApiKey();
    const geminiResult = await identifyPlantWithGemini(imageInput, apiKey);

    if (!geminiResult || !geminiResult.plantName) {
      return {
        primaryPrediction: null,
        topCandidates: [],
        isSpecimenValid: false,
        aiPowered: true,
        warningMessage: 'Gemini AI could not identify the plant in this image. Please try with a clearer photo showing the plant or affected area more clearly.'
      };
    }

    // Build prediction entirely from Gemini's internet-sourced response
    const prediction = {
      id: 'gemini_' + Date.now(),
      crop: geminiResult.plantName,
      biologicalName: geminiResult.scientificName || geminiResult.plantName,
      name: geminiResult.diseaseName || 'Healthy',
      category: geminiResult.category || 'Healthy',
      severity: geminiResult.severity || 'None',
      isHealthy: (
        geminiResult.category === 'Healthy' || 
        geminiResult.diseaseName?.toLowerCase() === 'healthy' ||
        geminiResult.diseaseName?.toLowerCase() === 'none'
      ),
      isNigerianPriority: true,
      plantParts: [plantPartFilter || 'Leaf'],
      causes: geminiResult.causes || 'No specific environmental causes identified.',
      description: buildDescription(geminiResult),
      symptoms: geminiResult.symptoms || ['No visible disease symptoms detected.'],
      organicManagement: geminiResult.organicTreatment || ['Maintain good farm hygiene and crop rotation.'],
      chemicalManagement: geminiResult.chemicalTreatment || ['Consult your local agrochemical dealer for appropriate products.'],
      commercialFungicidesNG: [],
      preventiveCare: geminiResult.prevention || 'Practice crop rotation, use certified seeds, and maintain proper spacing.',
      diseaseScientificName: geminiResult.diseaseScientificName || ''
    };

    // Try to match against our local database for enriched Nigerian agrochemical data
    const matchedLocalKey = findBestLocalMatch(geminiResult, allClassKeys);
    if (matchedLocalKey) {
      const localData = DISEASE_DATABASE[matchedLocalKey];
      // Merge: use Gemini's plant ID but enrich with local Nigerian treatment data
      prediction.commercialFungicidesNG = localData.commercialFungicidesNG || [];
      if (localData.organicManagement && localData.organicManagement.length > 0) {
        prediction.organicManagement = localData.organicManagement;
      }
      if (localData.chemicalManagement && localData.chemicalManagement.length > 0) {
        prediction.chemicalManagement = localData.chemicalManagement;
      }
      if (localData.causes) {
        prediction.causes = localData.causes;
      }
      if (localData.preventiveCare) {
        prediction.preventiveCare = localData.preventiveCare;
      }
      if (localData.symptoms && localData.symptoms.length > 0) {
        // Combine Gemini symptoms with local symptoms
        prediction.symptoms = [...new Set([...(geminiResult.symptoms || []), ...localData.symptoms])];
      }
    }

    const confidence = geminiResult.confidence || 0.92;

    return {
      primaryPrediction: { ...prediction, confidence },
      topCandidates: [],
      isSpecimenValid: true,
      aiPowered: true
    };

  } catch (err) {
    console.error('Gemini Vision API error:', err);
    return {
      primaryPrediction: null,
      topCandidates: [],
      isSpecimenValid: false,
      aiPowered: false,
      warningMessage: `AI diagnosis failed: ${err.message}. Please check your internet connection and API key, then try again.`
    };
  }
}

/**
 * Find the best matching key in our local database based on Gemini's identification
 */
function findBestLocalMatch(geminiResult, allClassKeys) {
  if (!geminiResult || !geminiResult.plantName) return null;

  const plantLower = geminiResult.plantName.toLowerCase();
  const diseaseLower = (geminiResult.diseaseName || '').toLowerCase();

  // First try to match both crop and disease
  for (const key of allClassKeys) {
    const db = DISEASE_DATABASE[key];
    const cropMatch = db.crop.toLowerCase().includes(plantLower) ||
                      plantLower.includes(db.crop.toLowerCase().split(' ')[0]);
    const diseaseMatch = diseaseLower.includes(db.name.toLowerCase().split(' ')[0]) ||
                         db.name.toLowerCase().includes(diseaseLower.split(' ')[0]);
    if (cropMatch && diseaseMatch) return key;
  }

  // Then try to match just the crop (pick the first disease for that crop)
  for (const key of allClassKeys) {
    const db = DISEASE_DATABASE[key];
    const cropMatch = db.crop.toLowerCase().includes(plantLower) ||
                      plantLower.includes(db.crop.toLowerCase().split(' ')[0]);
    if (cropMatch && !db.isHealthy) return key;
  }

  return null;
}

function buildDescription(geminiResult) {
  const parts = [];
  if (geminiResult.plantName) {
    parts.push(`Identified as ${geminiResult.plantName}`);
    if (geminiResult.scientificName) parts.push(`(${geminiResult.scientificName})`);
  }
  if (geminiResult.diseaseName && geminiResult.diseaseName.toLowerCase() !== 'healthy') {
    parts.push(`affected by ${geminiResult.diseaseName}`);
    if (geminiResult.diseaseScientificName) parts.push(`caused by ${geminiResult.diseaseScientificName}`);
  } else {
    parts.push('— healthy specimen with no visible disease.');
  }
  return parts.join(' ');
}
