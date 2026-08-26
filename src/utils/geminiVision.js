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

export function getApiKey() {
  // Check .env.local first (set via VITE_GEMINI_API_KEY in .env.local)
  const envKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (envKey) return envKey;

  // Check if saved in local user profile session
  try {
    const userStr = localStorage.getItem('farmlens_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.apiKey) return user.apiKey;
    }
  } catch (e) {
    console.warn('Failed to read user apiKey:', e);
  }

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
  if (import.meta.env?.VITE_GEMINI_API_KEY) return true;

  try {
    const userStr = localStorage.getItem('farmlens_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.apiKey) return true;
    }
  } catch (e) {
    // ignore
  }

  return Boolean(localStorage.getItem(STORAGE_KEY));
}

/**
 * Generates a conversational AI response using the Gemini API.
 * Uses the system prompt and passes the multi-turn conversation history.
 *
 * @param {Array} messages - List of chat message objects
 * @param {object} activeSpecimen - The active scan diagnosis (if any)
 * @param {string} apiKey - Gemini API Key
 * @returns {Promise<string>} The generated text response
 */
export async function generateChatResponseWithGemini(messages, activeSpecimen = null, apiKey) {
  if (!apiKey) {
    throw new Error('API key is required.');
  }

  // Format messages into Gemini's contents array structure
  const contents = messages.map(msg => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  // Setup the system instructions
  let systemInstructionText = `You are Dr. Lens, an expert AI Agricultural Extension Officer specializing in Nigerian smallholder farming, crop pest/disease management, and inputs.
Your knowledge base covers 50+ crop diseases across Maize, Cassava, Yam, Rice, Tomato, Pepper, Potato, Cowpea (Beans), Cocoa, Okra, Cucumber, and Citrus.

Key Extension Guidelines:
1. Recommend original tested fungicides and insecticides available in Nigeria:
   - Contact Fungicides (Surface prevention): Emzeb 80 WP (Mancozeb 80%), Glory Fungicide, Copper Hydroxide. Price range: ₦2,500 – ₦5,500.
   - Systemic Fungicides (Internal curative): Ridomil Gold 250g (Metalaxyl + Mancozeb), Funguforce Gold (Azoxystrobin + Difenoconazole), Ortiva Top, Vanguish 1L. Price range: ₦3,500 – ₦8,500.
   - Application Frequency: Spray every 7–10 days during the rainy season.
2. For Fall Armyworm (Maize): Emamectin Benzoate 5% SG or Vanguish 1L directly into central whorls, or dry ash/sand mixed with neem powder.
3. For Tuta Absoluta (Tomato): Vanguish 1L, yellow pheromone traps, destroy nightshade weeds.
4. For Cassava Mosaic (CMD): Recommend NASC certified TME 419 cuttings; rogue out infected plants within first 90 days.
5. For Yam Anthracnose: Pre-planting seed tuber dip in Emzeb 80 WP + wood ash; stake vines 2-3m high.
6. For Rice Blast: FARO 44 / FARO 52 seeds; Funguforce Gold spray at tillering and booting.

Keep responses concise, highly practical, encouraging, friendly, and clear for Nigerian farmers. You can answer basic greetings like "Hi", "How are you doing?" and other conversational questions naturally, but always guide the user back to farming, crop health, or their agricultural needs.`;

  if (activeSpecimen && activeSpecimen.primaryPrediction) {
    const p = activeSpecimen.primaryPrediction;
    systemInstructionText += `\n\nCURRENT CONTEXT: The user is currently inspecting a ${p.crop} crop specimen diagnosed with ${p.name} (${p.category}). Scientific name: ${p.biologicalName || 'N/A'}. Severity is ${p.severity}. If they ask relevant follow-up questions, apply this context.`;
  }

  const requestBody = {
    systemInstruction: {
      parts: [{ text: systemInstructionText }]
    },
    contents: contents
  };

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API Error: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Received empty response from AI.');
  }

  return rawText;
}
