// Gemini Vision API client for plant identification and disease diagnosis

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent';

const STORAGE_KEY = 'farmlens_gemini_api_key';

const PROMPT = `You are an expert agricultural scientist specializing in Nigerian crops. Analyze this plant/crop image and identify:
1. PLANT_NAME: The exact common name of the plant/crop (e.g., Yam, Cassava, Maize, Rice, Tomato, Pepper, Cocoa, Cowpea, Okra, Potato, Orange, Soybean)
2. SCIENTIFIC_NAME: The scientific/biological name
3. DISEASE_NAME: The specific disease or pest affecting it (or "Healthy" if no disease)
4. DISEASE_SCIENTIFIC_NAME: Scientific name of the pathogen/pest if applicable
5. CATEGORY: One of: Fungal Disease, Bacterial Disease, Viral Disease, Insect Pest, Healthy
6. SEVERITY: One of: None, Low, Moderate, High, Critical
7. SYMPTOMS: List 3-5 visible symptoms you can see
8. ORGANIC_TREATMENT: List 2-3 organic/cultural management steps
9. CHEMICAL_TREATMENT: List 2-3 chemical treatment options (include Nigerian brand names if possible like Emzeb 80 WP, Ridomil Gold, Funguforce Gold, Ortiva Top)
10. CAUSES: Environmental causes of this disease
11. PREVENTION: Preventive care advice

Respond ONLY in this exact JSON format (no markdown, no code fences, just raw JSON):
{"plantName":"...","scientificName":"...","diseaseName":"...","diseaseScientificName":"...","category":"...","severity":"...","symptoms":["..."],"organicTreatment":["..."],"chemicalTreatment":["..."],"causes":"...","prevention":"...","confidence":0.95}`;

/**
 * Identify a plant and diagnose disease from an image using the Gemini Vision API.
 *
 * @param {string} imageDataUrl - A base64 data URL (e.g. "data:image/jpeg;base64,/9j/...")
 * @param {string} apiKey - Gemini API key
 * @returns {Promise<object>} Parsed diagnosis result
 */
export async function identifyPlantWithGemini(imageDataUrl, apiKey) {
  if (!imageDataUrl) {
    throw new Error('No image provided. Please capture or upload an image first.');
  }
  if (!apiKey) {
    throw new Error('Gemini API key is required. Please add your API key in settings.');
  }

  // Strip the data URL prefix to get raw base64 data
  const base64Data = imageDataUrl.replace(/^data:image\/\w+;base64,/, '');

  // Determine mime type from the data URL
  const mimeMatch = imageDataUrl.match(/^data:(image\/\w+);base64,/);
  const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

  const requestBody = {
    contents: [
      {
        parts: [
          { text: PROMPT },
          {
            inline_data: {
              mime_type: mimeType,
              data: base64Data,
            },
          },
        ],
      },
    ],
  };

  let response;
  try {
    response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });
  } catch (networkError) {
    throw new Error(
      `Network error while contacting Gemini API. Please check your internet connection. (${networkError.message})`
    );
  }

  if (!response.ok) {
    const errorBody = await response.text().catch(() => 'Unknown error');
    if (response.status === 400) {
      throw new Error('Invalid request. The image may be corrupted or in an unsupported format.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error('Invalid or expired API key. Please check your Gemini API key in settings.');
    }
    if (response.status === 429) {
      throw new Error('API rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(`Gemini API error (${response.status}): ${errorBody}`);
  }

  const data = await response.json();

  // Extract the text response from the Gemini API structure
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error(
      'Gemini API returned an empty or unexpected response. The image may not contain a recognizable plant.'
    );
  }

  // Clean the response text — strip markdown code fences if present
  const cleanedText = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  let result;
  try {
    result = JSON.parse(cleanedText);
  } catch (parseError) {
    throw new Error(
      `Failed to parse Gemini response as JSON. Raw response: ${cleanedText.substring(0, 200)}`
    );
  }

  return result;
}

/**
 * Retrieve the Gemini API key.
 * Priority: 1) .env.local (VITE_GEMINI_API_KEY)  2) localStorage
 * @returns {string|null}
 */
export function getApiKey() {
  // Check .env.local first (set via VITE_GEMINI_API_KEY in .env.local)
  const envKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (envKey) return envKey;
  return localStorage.getItem(STORAGE_KEY);
}

/**
 * Save a Gemini API key to localStorage.
 * @param {string} key
 */
export function saveApiKey(key) {
  localStorage.setItem(STORAGE_KEY, key);
}

/**
 * Check whether a Gemini API key is available (env or localStorage).
 * @returns {boolean}
 */
export function hasApiKey() {
  return Boolean(import.meta.env?.VITE_GEMINI_API_KEY || localStorage.getItem(STORAGE_KEY));
}
