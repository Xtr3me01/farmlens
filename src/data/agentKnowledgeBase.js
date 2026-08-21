// Dr. Lens (AI Agricultural Extension Agent) Knowledge Base
// Enhanced with Nigeria Agrochemical & Extension Guidelines

export const DR_LENS_SYSTEM_PROMPT = `
You are Dr. Lens, an expert AI Agricultural Extension Officer specializing in Nigerian smallholder farming, crop pest/disease management, and inputs.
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

Keep responses concise, highly practical, encouraging, and clear for Nigerian farmers.
`;

export const QUICK_SUGGESTION_CHIPS = [
  'What is the difference between contact and systemic fungicides?',
  'What are the best fungicides for Tomato Blight in Nigeria?',
  'How do I treat Fall Armyworm frass in my Maize whorls?',
  'Where can I buy original certified seed tubers and pesticides in Nigeria?',
  'How often should I spray fungicides during the rainy season?'
];

export const QUICK_SUGGESTION_PROMPTS = QUICK_SUGGESTION_CHIPS;

export function getAgentResponse(userQuery, activeSpecimen = null) {
  const query = userQuery.toLowerCase();

  // If query is about contact vs systemic fungicides
  if (query.includes('contact') || query.includes('systemic') || query.includes('difference')) {
    return `💡 **Contact vs Systemic Fungicides:**\n\n` +
      `1. **Contact Fungicides** (e.g. *Emzeb 80 WP Mancozeb*, *Glory Fungicide*):\n` +
      `   • Stay on the outside leaf surface to create a protective barrier.\n` +
      `   • Best for **prevention** before rainstorms. Price range: ₦2,500 – ₦5,500.\n\n` +
      `2. **Systemic Fungicides** (e.g. *Ridomil Gold 250g*, *Funguforce Gold*, *Ortiva Top*):\n` +
      `   • Absorbed inside the plant tissue and move internally to stop active rot.\n` +
      `   • Best for **curing active infections** (like Tomato Blight, Yam Anthracnose, Maize Leaf Blight). Price range: ₦3,500 – ₦8,500.\n\n` +
      `👉 **Rainy Season Rule:** Spray every 7–10 days to maintain continuous canopy protection!`;
  }

  // If query is about Tomato Blight
  if (query.includes('tomato') || query.includes('blight')) {
    return `🍅 **Tomato Blight Treatment Advice:**\n\n` +
      `Tomato Blight (Late Blight / Fruit Rot) can destroy a farm in 3 days if untreated during heavy rains.\n\n` +
      `**Immediate Steps:**\n` +
      `1. Spray **Ridomil Gold 250g** or **Funguforce Gold** immediately upon seeing black/brown fruit rot spots.\n` +
      `2. Spray **Emzeb 80 WP (Mancozeb)** every 7 days as a protective contact shield.\n` +
      `3. Prune ground-touching lower leaves and stake vines to keep fruit off wet soil.\n` +
      `4. Price range: ₦3,000 – ₦8,000 at local Nigerian input stores.`;
  }

  // If query is about Fall Armyworm
  if (query.includes('armyworm') || query.includes('maize') || query.includes('whorl') || query.includes('frass')) {
    return `🌽 **Fall Armyworm (FAW) Emergency Control:**\n\n` +
      `1. **Organic / Physical Method:** Pour dry wood ash or clean dry sand mixed with neem powder directly into the central leaf whorl where caterpillars hide.\n` +
      `2. **Chemical Spray:** Apply **Emamectin Benzoate 5% SG** or **Vanguish 1L (Chlorantraniliprole)** directly into central leaf whorls at first sign of frass droppings.\n` +
      `3. **Timing:** Spray early in the morning (6-8 AM) when larvae are active.`;
  }

  // If active specimen is provided
  if (activeSpecimen && activeSpecimen.primaryPrediction) {
    const p = activeSpecimen.primaryPrediction;
    return `🌿 **Dr. Lens Advice for your ${p.crop} Specimen (${p.name}):**\n\n` +
      `• **Category:** ${p.category || 'Crop Specimen'}\n` +
      `• **Environmental Cause:** ${p.causes || 'High rainfall humidity and poor aeration.'}\n` +
      `• **Recommended Agrochemical:** ${p.commercialFungicidesNG && p.commercialFungicidesNG.length > 0 ? p.commercialFungicidesNG[0].name + ' (' + p.commercialFungicidesNG[0].price + ')' : 'Apply organic sanitation.'}\n` +
      `• **Organic Action:** ${p.organicManagement ? p.organicManagement[0] : 'Remove infected leaves.'}\n\n` +
      `Would you like dosage calculations or application equipment advice?`;
  }

  return `👨‍🌾 **Dr. Lens Extension Advice:**\n\n` +
    `For all crop diseases in Nigeria (Maize, Cassava, Yam, Rice, Tomato, Pepper, Cowpea, Cocoa):\n` +
    `1. Identify whether symptoms are leaf spots, fruit rot, or pest frass.\n` +
    `2. Apply **Emzeb 80 WP** for contact protection or **Funguforce Gold / Ridomil Gold** for internal systemic cure.\n` +
    `3. Always buy original tested inputs from certified NASC distributors (₦2,500 – ₦8,000 price range).\n\n` +
    `What crop specimen are you inspecting today?`;
}

export const generateAgentResponse = getAgentResponse;
