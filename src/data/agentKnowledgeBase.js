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
  const query = userQuery.toLowerCase().trim();

  // 1. GREETINGS & SMALL TALK
  if (query === 'hi' || query === 'hello' || query === 'hey' || query.includes('how are you') || query.includes('how far') || query.includes('good morning') || query.includes('good afternoon') || query.includes('good evening') || query.includes('hello doctor') || query.includes('hi doctor')) {
    return `👨‍🌾 **Hello! I am Dr. Lens, your AI Agricultural Extension Agent.**\n\n` +
      `How are you doing today? I am here to help you inspect crops, diagnose diseases, and find the right solutions.\n\n` +
      `You can ask me questions like:\n` +
      `• *"I am inspecting Rice, show me healthy and diseased examples."*\n` +
      `• *"What should I do to treat Tomato Blight?"*\n` +
      `• *"What traditional methods can I use for pests?"*\n` +
      `• *"Where can I buy original certified seeds and pesticides in Nigeria?"*`;
  }

  // 2. EXAMPLES OF HEALTHY & DISEASED CROPS
  if (query.includes('inspect') || query.includes('example') || query.includes('healthy') || query.includes('diseased') || query.includes('show me') || query.includes('rice') || query.includes('maize') || query.includes('cassava') || query.includes('yam') || query.includes('tomato') || query.includes('pepper')) {
    
    if (query.includes('rice')) {
      return `🌾 **Rice - Healthy vs. Diseased Examples:**\n\n` +
        `🟢 **Healthy Rice:** Leaf blades are bright green, uniform, and stand upright. Stems are sturdy and erect. Grains are plump, smooth, and clean.\n\n` +
        `🔴 **Diseased Rice Examples:**\n` +
        `1. **Rice Blast (Fungal):** Diamond-shaped, spindle-like gray spots with brown borders on leaves. Vine-choking leaf drying.\n` +
        `2. **Brown Spot (Fungal):** Numerous small, oval-shaped brown spots on leaves resembling sesame seeds.\n` +
        `3. **Bacterial Leaf Blight:** Yellowish-white wavy stripes starting from leaf tips running down the margins.\n\n` +
        `*Tip: If you see spots, inspect and snap a photo to get a customized diagnosis!*`;
    }

    if (query.includes('maize')) {
      return `🌽 **Maize - Healthy vs. Diseased Examples:**\n\n` +
        `🟢 **Healthy Maize:** Dark green broad leaves without holes, thick stalks, cob filled to the tip with yellow/white kernels.\n\n` +
        `🔴 **Diseased Maize Examples:**\n` +
        `1. **Fall Armyworm (FAW):** Heavy leaf chewing/ragged holes, sawdust-like frass (waste) inside the central leaf whorl.\n` +
        `2. **Maize Leaf Blight (Fungal):** Long, cigar-shaped grayish-green lesions running parallel to leaf veins.\n` +
        `3. **Maize Streak Virus (Viral):** Long yellow stripes running along the length of leaves. Stunted crop growth.\n\n` +
        `*To treat: For FAW, spray Emamectin Benzoate early morning or use sand/ash in whorls!*`;
    }

    if (query.includes('cassava')) {
      return `🌿 **Cassava - Healthy vs. Diseased Examples:**\n\n` +
        `🟢 **Healthy Cassava:** Large, green palm-shaped leaves, smooth pink/white stems, plump healthy roots.\n\n` +
        `🔴 **Diseased Cassava Examples:**\n` +
        `1. **Cassava Mosaic Disease (CMD):** Curling, twisting, wrinkling leaf distortion with yellow mosaic patches.\n` +
        `2. **Cassava Anthracnose (CAD):** Depressed cankers on stems, leading to stem breakage and leaf wilting.\n\n` +
        `*To treat: Plant certified NASC disease-resistant cuttings like TME 419.*`;
    }

    if (query.includes('yam')) {
      return `🌱 **Yam - Healthy vs. Diseased Examples:**\n\n` +
        `🟢 **Healthy Yam:** Deep green vines climbing stakes, heart-shaped leaves, clean tubers without rot.\n\n` +
        `🔴 **Diseased Yam Examples:**\n` +
        `1. **Yam Anthracnose (Fungal):** Black leaf lesions, black vine rot, vine wilting, and reduced tuber size.\n` +
        `2. **Yam Mosaic Virus:** Narrow leaves with pale green mosaic patches; stunted vine development.\n\n` +
        `*To treat: Pre-treat seed tubers with Emzeb 80 WP + wood ash before planting.*`;
    }

    if (query.includes('tomato')) {
      return `🍅 **Tomato - Healthy vs. Diseased Examples:**\n\n` +
        `🟢 **Healthy Tomato:** Sturdy green vines, lush leaves, firm glossy red tomatoes with no black lesions.\n\n` +
        `🔴 **Diseased Tomato Examples:**\n` +
        `1. **Late Blight (Fungal):** Dark water-soaked lesions on leaves and stems, leathery dark patches on fruits.\n` +
        `2. **Tuta Absoluta (Pest):** Silver mines/tunnels in leaves, pinholes chewed into stalks and green/red fruits.\n\n` +
        `*To treat: Spray Ridomil Gold or Ortiva Top immediately. Use yellow pheromone sticky traps.*`;
    }
  }

  // 3. WHAT SHOULD I DO / WHAT TO BUY / TRADITIONAL METHODS / WHERE TO GO
  if (query.includes('what should') || query.includes('what to do') || query.includes('what to buy') || query.includes('where to go') || query.includes('traditional') || query.includes('chemical') || query.includes('pesticide') || query.includes('how to treat') || query.includes('cure') || query.includes('treatment')) {
    
    // Check if active specimen exists
    if (activeSpecimen && activeSpecimen.primaryPrediction) {
      const p = activeSpecimen.primaryPrediction;
      return `🌿 **Treatment Guide for your scanned ${p.crop} (${p.name}):**\n\n` +
        `**1. What Chemical to Buy (Nigerian Brand Names):**\n` +
        `• For systemic curative action, buy **Ridomil Gold 250g** or **Funguforce Gold** (₦3,500 – ₦8,500).\n` +
        `• For contact protective shield, buy **Emzeb 80 WP (Mancozeb)** or **Glory Fungicide** (₦2,500 – ₦5,500).\n` +
        `• Spray frequency: Every 7–10 days in the rainy season.\n\n` +
        `**2. Traditional / Organic Methods:**\n` +
        `• **Neem Leaf Extract (Organic Spray):** Crush 1kg of fresh neem leaves, soak in 5 liters of water for 24 hours, strain, mix with a teaspoon of liquid soap, and spray leaves.\n` +
        `• **Pruning & Spacing:** Cut off lower leaves showing spots to increase airflow. Stake crop to avoid ground contact.\n` +
        `• **Ash Treatment:** For leaf spots or stem bores, sprinkle dry wood ash on soil/stem whorls.\n\n` +
        `**3. Certified Places to Go in Nigeria:**\n` +
        `• **National Agricultural Seeds Council (NASC):** Certified seed outlets in your state capital.\n` +
        `• **Major Agro-Markets:** Sabon Gari Market (Kano), Mile 12 Market (Lagos), Gboko Input Depot (Benue), Bodija (Ibadan).\n` +
        `• *Warning: Only buy from registered agro-dealers to avoid fake repackaged inputs!*`;
    }

    // Default Treatment advice if no active specimen
    return `👨‍🌾 **Agricultural Treatment & Input Guide:**\n\n` +
      `**1. What to Buy (Tested in Nigeria):**\n` +
      `• **Fungal disease:** Buy **Emzeb 80 WP** (contact Mancozeb) or **Ridomil Gold** (systemic). Price range: ₦2,500 – ₦8,500.\n` +
      `• **Pests (Armyworm/Tuta):** Buy **Emamectin Benzoate 5% SG** or **Vanguish 1L**. Price range: ₦4,000 – ₦9,000.\n\n` +
      `**2. Traditional Methods:**\n` +
      `• **Neem Leaf Spray:** Crush neem leaves, soak in water for 24h, filter, add soap, and spray.\n` +
      `• **Wood Ash & Sand:** Pour wood ash directly into Maize whorls to dehydrate caterpillars.\n\n` +
      `**3. Certified Places to Go:**\n` +
      `• State ADP (Agricultural Development Programme) offices.\n` +
      `• NASC (National Agricultural Seeds Council) licensed seed/input dealers.\n` +
      `• Avoid roadside hawkers selling cheap unlabelled powders as they are often counterfeit.`;
  }

  // 4. Default fallback advice
  if (activeSpecimen && activeSpecimen.primaryPrediction) {
    const p = activeSpecimen.primaryPrediction;
    return `🌿 **Dr. Lens Advice for your ${p.crop} Specimen (${p.name}):**\n\n` +
      `• **Category:** ${p.category || 'Crop Specimen'}\n` +
      `• **Environmental Cause:** ${p.causes || 'High rainfall humidity and poor aeration.'}\n` +
      `• **Recommended Agrochemical:** ${p.commercialFungicidesNG && p.commercialFungicidesNG.length > 0 ? p.commercialFungicidesNG[0].name + ' (' + p.commercialFungicidesNG[0].price + ')' : 'Apply organic sanitation.'}\n` +
      `• **Organic Action:** ${p.organicManagement ? p.organicManagement[0] : 'Remove infected leaves.'}\n\n` +
      `What questions do you have about this diagnosis? You can ask me what chemical to buy, traditional methods, or where to buy inputs in Nigeria.`;
  }

  return `👨‍🌾 **Dr. Lens Agricultural Advisor:**\n\n` +
    `Ask me specific questions about crop inspection or diseases. For example:\n` +
    `1. *"inspect tomato"* - to learn about healthy and diseased tomatoes.\n` +
    `2. *"what should I do"* - to learn about treatments, what to buy, and traditional neem leaf/ash methods.\n` +
    `3. *"where to buy"* - to locate certified NASC agro-dealers and major inputs markets in Nigeria.`;
}

export const generateAgentResponse = getAgentResponse;
