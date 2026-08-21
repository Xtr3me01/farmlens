// Nigerian Crop Disease & Pest Knowledge Base
// Enhanced with Nigeria Agrochemical & Fungicide Sourcing Data (2026)

export const NIGERIAN_PRIORITY_CROPS = ['Corn (Maize)', 'Tomato', 'Pepper (bell)', 'Potato', 'Orange', 'Soybean', 'Cassava', 'Yam', 'Rice', 'Cowpea (Beans)', 'Cocoa', 'Okra', 'Cucumber'];

export const PLANT_PARTS_LIST = ['Leaf', 'Fruit / Pod', 'Stem / Vine', 'Tuber / Root'];

export const DISEASE_DATABASE = {
  // --- CORN (MAIZE) ---
  'Corn_(maize)___Fall_armyworm': {
    id: 'corn_fall_armyworm',
    crop: 'Corn (Maize)',
    biologicalName: 'Spodoptera frugiperda',
    name: 'Fall Armyworm (FAW) Infestation',
    category: 'Insect Pest',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Fruit / Pod'],
    causes: 'High humidity, night-flying adult moths, continuous maize cropping.',
    description: 'Devastating invasive insect pest in Nigeria. Caterpillar larvae feed inside the maize whorl, creating ragged leaf holes, heavy sawdust-like frass (droppings), and cob destruction.',
    symptoms: [
      'Heavy dark brown/greenish frass (droppings) accumulated in maize whorls and leaves',
      'Ragged "windowpane" leaf chewing holes and tattered leaf canopy',
      'Larvae feeding inside growing central whorl, destroying tassel and cob'
    ],
    organicManagement: [
      'Apply fine wood ash or clean dry sand mixed with neem powder directly into the central leaf whorl',
      'Spray Neem seed kernel extract (NSKE 5%) or Bacillus thuringiensis (Bt) early morning'
    ],
    chemicalManagement: [
      'Apply Emamectin Benzoate (Proclaim/Belt 5% SG) or Chlorantraniliprole (Coragen) directly into whorls',
      'Recommended Insecticide: Vanguish 1L or Attacke insecticide at first sign of frass'
    ],
    commercialFungicidesNG: [
      { name: 'Emamectin Benzoate 5% SG', type: 'Systemic Insecticide', price: '₦3,500 – ₦6,500', active: 'Emamectin benzoate', frequency: 'Direct whorl application at first sighting' },
      { name: 'Vanguish 1L', type: 'Systemic Broad-Spectrum', price: '₦4,500 – ₦8,000', active: 'Chlorantraniliprole', frequency: 'Spray every 14 days during peak moth flight' }
    ],
    preventiveCare: 'Plant early with first rains. Intercrop maize with Desmodium (push-pull technology) or cowpea.'
  },
  'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot': {
    id: 'corn_gray_spot',
    crop: 'Corn (Maize)',
    biologicalName: 'Cercospora zeae-maydis / Exserohilum',
    name: 'Maize Leaf Blight / Gray Spot',
    category: 'Fungal Disease',
    severity: 'High',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine'],
    causes: 'High relative humidity, heavy rainfall spells, infected crop debris, overcrowded planting.',
    description: 'One of the most common fungal diseases affecting maize farmers in Nigeria. Produces long brown streaks and gray rectangular lesions running parallel to leaf veins.',
    symptoms: [
      'Long brown streaks and rectangular spots on leaves',
      'Drying and premature leaf death',
      'Extensive leaf canopy blighting'
    ],
    organicManagement: [
      'Rotate crops with cowpea, soybean, or cassava for 2 years',
      'Plant resistant hybrid seeds (e.g. SAMMAZ 15, SAMMAZ 27 certified by NASC)',
      'Ensure 75cm x 25cm plant spacing for adequate ventilation'
    ],
    chemicalManagement: [
      'Recommended Fungicide: Apply Systemic Fungicide (Funguforce Gold / Ortiva Top / Azoxystrobin + Difenoconazole) at first sign of lesions',
      'Spray Contact Fungicide (Emzeb 80 WP Mancozeb) preventatively during continuous rain'
    ],
    commercialFungicidesNG: [
      { name: 'Funguforce Gold 1kg', type: 'Systemic Fungicide', price: '₦4,500 – ₦8,000', active: 'Azoxystrobin + Difenoconazole', frequency: 'Spray every 10–14 days' },
      { name: 'Emzeb 80 WP (1kg)', type: 'Contact Protective', price: '₦3,000 – ₦5,500', active: 'Mancozeb 80%', frequency: 'Spray every 7–10 days in rainy season' }
    ],
    preventiveCare: 'Plow down crop residues post-harvest to reduce fungal spores in soil.'
  },
  'Corn_(maize)___Common_rust_': {
    id: 'corn_common_rust',
    crop: 'Corn (Maize)',
    biologicalName: 'Puccinia sorghi',
    name: 'Common Rust',
    category: 'Fungal Disease',
    severity: 'Moderate',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine'],
    causes: 'Cool humid weather (16-23°C), windborne fungal spores, susceptible varieties.',
    description: 'Pustules containing powdery reddish-brown spores on both upper and lower leaf surfaces.',
    symptoms: ['Small oval brown pustules', 'Powdery rust spores rubbing off on fingers', 'Chlorotic halo surrounding pustules'],
    organicManagement: ['Use rust-resistant maize cultivars', 'Plant early in the rain season to avoid spore peak'],
    chemicalManagement: ['Recommended Treatment: Spray Mancozeb (Emzeb 80 WP) or Ortiva Top if pustules cover >15% leaf area'],
    commercialFungicidesNG: [
      { name: 'Emzeb 80 WP Mancozeb', type: 'Contact Protective', price: '₦3,000 – ₦5,000', active: 'Mancozeb 80%', frequency: 'Spray at 10-day intervals' },
      { name: 'Ortiva Top', type: 'Systemic Fungicide', price: '₦5,000 – ₦8,500', active: 'Azoxystrobin + Difenoconazole', frequency: 'Apply at tassel emergence' }
    ],
    preventiveCare: 'Maintain balanced nitrogen fertilizer; excess nitrogen promotes rust.'
  },
  'Corn_(maize)___healthy': {
    id: 'corn_healthy',
    crop: 'Corn (Maize)',
    biologicalName: 'Zea mays',
    name: 'Healthy Maize Specimen',
    category: 'Healthy',
    severity: 'None',
    isHealthy: true,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Fruit / Pod'],
    description: 'Plant tissue is dark green, vibrant, with no insect frass, leaf chewing, necrotic spots, or rust pustules.',
    symptoms: ['Uniform green foliage', 'Sturdy cell structure', 'Clean midrib and margins'],
    organicManagement: ['Maintain routine weeding at 2-3 weeks post planting', 'Apply neem oil spray as natural protective barrier'],
    chemicalManagement: ['No treatment required. Apply nitrogen top-dressing (NPK 20-10-10 or Urea) at knee-height.'],
    commercialFungicidesNG: [],
    preventiveCare: 'Keep field perimeter free of wild grassy weeds.'
  },

  // --- TOMATO ---
  'Tomato___Late_blight': {
    id: 'tomato_late_blight',
    crop: 'Tomato',
    biologicalName: 'Phytophthora infestans',
    name: 'Tomato Blight (Late Blight / Fruit Rot)',
    category: 'Fungal Disease',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod', 'Stem / Vine'],
    causes: 'High rainfall, continuous leaf wetness, cool nights, uncertified market seeds.',
    description: 'Highlight: Tomato blight can wipe out an entire farm within 3 days if ignored. Produces dark water-soaked spots on leaves and firm greasy black/brown rot lesions on fruits.',
    symptoms: [
      'Large pale green to dark brown/black water-soaked spots on leaves and fruit',
      'Firm greasy dark rot lesions on green and red tomatoes',
      'White cottony fungal mold on leaf undersides in morning dew'
    ],
    organicManagement: [
      'Remove and burn infected plants immediately outside field',
      'Stake tomato vines off soil and prune ground-touching foliage',
      'Mulch soil with dry straw to prevent spore splash'
    ],
    chemicalManagement: [
      'Immediate Treatment: Apply Contact Fungicide (Emzeb 80 WP Mancozeb / Glory Fungicide) for prevention',
      'Apply Systemic Fungicide (Ridomil Gold 250g / Funguforce Gold / Ortiva Top) immediately after first rot spot; repeat every 7–10 days'
    ],
    commercialFungicidesNG: [
      { name: 'Ridomil Gold 250g', type: 'Systemic Fungicide', price: '₦3,500 – ₦6,500', active: 'Metalaxyl 4% + Mancozeb 64%', frequency: 'Spray every 7–10 days during rainy season' },
      { name: 'Funguforce Gold 1kg', type: 'Systemic Curative', price: '₦4,500 – ₦8,000', active: 'Azoxystrobin + Difenoconazole', frequency: 'Curative spray upon first sighting' },
      { name: 'Emzeb 80 WP Mancozeb', type: 'Contact Protective', price: '₦3,000 – ₦5,500', active: 'Mancozeb 80%', frequency: 'Preventive spray every 7 days' }
    ],
    preventiveCare: 'Avoid overhead watering. Always purchase original certified seeds from NASC.'
  },
  'Tomato___Early_blight': {
    id: 'tomato_early_blight',
    crop: 'Tomato',
    biologicalName: 'Alternaria solani',
    name: 'Tomato Early Blight (Target Spot)',
    category: 'Fungal Disease',
    severity: 'Moderate',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Fruit / Pod'],
    causes: 'Warm humid weather (24-29°C), soil splash, infected nightshade weeds.',
    description: 'Concentric ring "target board" pattern lesions starting on older lower leaves and fruit stems.',
    symptoms: ['Dark brown spots with target-like concentric rings', 'Yellowing around spots', 'Stem girdling at soil line and fruit stem rot'],
    organicManagement: ['Remove lower leaves', 'Stake vines', 'Apply Bacillus subtilis bio-fungicide'],
    chemicalManagement: ['Recommended Treatment: Spray Chlorothalonil or Funguforce Gold bi-weekly'],
    commercialFungicidesNG: [
      { name: 'Glory Agricultural Fungicide', type: 'Contact + Systemic', price: '₦3,200 – ₦5,800', active: 'Chlorothalonil', frequency: 'Spray every 10 days' },
      { name: 'Ortiva Top', type: 'Systemic Fungicide', price: '₦5,000 – ₦8,500', active: 'Azoxystrobin + Difenoconazole', frequency: 'Curative bi-weekly spray' }
    ],
    preventiveCare: 'Practice 3-year crop rotation away from solanaceous plants (potato/pepper).'
  },
  'Tomato___Tuta_absoluta': {
    id: 'tomato_tuta_absoluta',
    crop: 'Tomato',
    biologicalName: 'Tuta absoluta',
    name: 'Tomato Leafminer (Tuta Absoluta)',
    category: 'Insect Pest',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod', 'Stem / Vine'],
    causes: 'Warm temperatures, adult moth migration, lack of crop rotation.',
    description: 'Known as "Tomato Ebola" in Nigeria. Larvae burrow papery blister mines inside leaves and puncture fruit pods causing black frass and rotting.',
    symptoms: [
      'Irregular translucent, papery "blister" mines inside leaves',
      'Black frass pellets accumulated near leaf mines and fruit entry holes',
      'Punctured, rotting tomatoes with internal caterpillar feeding'
    ],
    organicManagement: ['Deploy yellow sticky traps', 'Spray Bacillus thuringiensis (Bt) or Neem seed oil'],
    chemicalManagement: ['Recommended Treatment: Spray Chlorantraniliprole (Vanguish 1L) or Spinetoram every 14 days'],
    commercialFungicidesNG: [
      { name: 'Vanguish 1L Insecticide', type: 'Systemic Insecticide', price: '₦4,500 – ₦8,000', active: 'Chlorantraniliprole', frequency: 'Apply every 14 days' }
    ],
    preventiveCare: 'Destroy nightshade weeds and clear old tomato field residues immediately.'
  },
  'Tomato___healthy': {
    id: 'tomato_healthy',
    crop: 'Tomato',
    biologicalName: 'Solanum lycopersicum',
    name: 'Healthy Tomato Specimen',
    category: 'Healthy',
    severity: 'None',
    isHealthy: true,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod', 'Stem / Vine'],
    description: 'Vibrant green compound leaves and firm, glossy smooth tomatoes with no discoloration, spots, or rot.',
    symptoms: ['Symmetrical leaflet growth', 'Rich green pigmentation', 'Firm petioles and clean fruit skin'],
    organicManagement: ['Maintain regular watering at soil level', 'Apply well-decomposed poultry manure or compost'],
    chemicalManagement: ['No treatment needed. Keep preventive copper spray schedule during heavy rains.'],
    commercialFungicidesNG: [],
    preventiveCare: 'Mulch soil surface to preserve moisture and suppress soil-borne pathogens.'
  },

  // --- CASSAVA (NIGERIAN STAPLE) ---
  'Cassava___Cassava_mosaic_disease': {
    id: 'cassava_cmd',
    crop: 'Cassava',
    biologicalName: 'African Cassava Mosaic Virus (ACMV)',
    name: 'Cassava Mosaic Disease (CMD)',
    category: 'Viral Disease',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Tuber / Root'],
    causes: 'Whitefly vectors (Bemisia tabaci), infected stem cuttings from previous harvest.',
    description: 'Nigeria is the world\'s largest cassava producer. CMD causes severe mosaic chlorosis on leaves, stem stunting, and up to 80% tuber root yield loss.',
    symptoms: ['Yellowish-white mosaic pattern on leaves', 'Distorted, twisted, undersized leaflets', 'Stunted stem and thin tuberous roots'],
    organicManagement: ['Plant certified CMD-resistant stem cuttings (TME 419, TMS 30572 from NASC/IITA)', 'Rogue out infected cassava plants in first 3 months'],
    chemicalManagement: ['Treatment Solution: Control whitefly vectors with Imidacloprid or Neem extract spray'],
    commercialFungicidesNG: [
      { name: 'Motorized Knapsack Sprayer (15L)', type: 'Application Equipment', price: '₦22,000 – ₦35,000', active: 'Spraying gear', frequency: 'For uniform canopy coverage' }
    ],
    preventiveCare: 'Obtain stem cuttings strictly from accredited NASC / IITA seed producers.'
  },
  'Cassava___Cassava_bacterial_blight': {
    id: 'cassava_cbb',
    crop: 'Cassava',
    biologicalName: 'Xanthomonas axonopodis pv. manihotis',
    name: 'Cassava Leaf Spot & Bacterial Blight',
    category: 'Bacterial Disease',
    severity: 'High',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine'],
    causes: 'High rainfall splash, infected cuttings, poor farm hygiene.',
    description: 'Highlight: Cassava leaf spot & blight reduces yield drastically. Angular water-soaked spots expand into leaf drop and stem gumming.',
    symptoms: ['Circular brown and angular water-soaked spots on leaves', 'Yellowish gum droplets on leaf petioles and stems', 'Severe leaf drop'],
    organicManagement: ['Use disease-free stem cuttings', 'Rotate with maize or cowpea'],
    chemicalManagement: ['Recommended Treatment: Spray Broad-Spectrum Copper-based Fungicide (Copper Hydroxide / Glory Fungicide)'],
    commercialFungicidesNG: [
      { name: 'Glory Fungicide', type: 'Broad-Spectrum Copper', price: '₦3,200 – ₦5,500', active: 'Copper Hydroxide', frequency: 'Spray bi-weekly in wet weather' },
      { name: 'Emzeb 80 WP Mancozeb', type: 'Contact Fungicide', price: '₦3,000 – ₦5,000', active: 'Mancozeb 80%', frequency: 'Spray at first spot sighting' }
    ],
    preventiveCare: 'Maintain wide planting distance and clear infected stems post-harvest.'
  },

  // --- YAM (NIGERIAN STAPLE) ---
  'Yam___Anthracnose': {
    id: 'yam_anthracnose',
    crop: 'Yam',
    biologicalName: 'Colletotrichum gloeosporioides',
    name: 'Yam Anthracnose (Dieback)',
    category: 'Fungal Disease',
    severity: 'High',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Tuber / Root'],
    causes: 'High humidity, rainy season splash, poor vine staking, infected seed tubers.',
    description: 'Black spot foliage lesions, vine dieback, and tuber dry rot in Dioscorea yams across Nigeria.',
    symptoms: ['Small dark brown spots with yellow borders on leaves', 'Blackening of vine tips and leaves', 'Early defoliation and tuber dry rot'],
    organicManagement: ['Intercrop yam with egusi melon or cowpea', 'Treat seed tubers with wood ash before planting', 'Stake vines high (2-3m)'],
    chemicalManagement: ['Recommended Treatment: Tuber dip with Mancozeb (Emzeb 80 WP) prior to planting; spray Ortiva Top / Funguforce Gold on vines during heavy rains'],
    commercialFungicidesNG: [
      { name: 'Emzeb 80 WP Mancozeb (1kg)', type: 'Tuber Dip & Foliage', price: '₦3,000 – ₦5,000', active: 'Mancozeb 80%', frequency: 'Tuber dip pre-planting + foliage spray' },
      { name: 'Funguforce Gold 1kg', type: 'Systemic Vine Spray', price: '₦4,500 – ₦8,000', active: 'Azoxystrobin + Difenoconazole', frequency: 'Spray every 14 days during vine growth' }
    ],
    preventiveCare: 'Select resistant yam cultivars (Dioscorea rotundata / D. alata).'
  },

  // --- PEPPER (BELL & CHILI) ---
  'Pepper,_bell___Bacterial_spot': {
    id: 'pepper_bacterial_spot',
    crop: 'Pepper (bell)',
    biologicalName: 'Xanthomonas euvesicatoria / Fungal Spot',
    name: 'Pepper Leaf Spot & Fungal Blight',
    category: 'Bacterial Disease',
    severity: 'High',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod'],
    causes: 'High humidity, overhead watering, poor plant spacing, insect vector feeding.',
    description: 'Highlight: Pepper plants are highly vulnerable to leaf curling, yellow patches, and corky brown spots on foliage and pods.',
    symptoms: ['Dark corky leaf spots', 'Yellow patches and leaf curling', 'Raised scab-like spots on pepper pods', 'Stunted fruit production'],
    organicManagement: ['Soak seeds in hot water (50°C) for 25 mins', 'Apply proper plant spacing (50cm)'],
    chemicalManagement: ['Treatment Solution: Use combined approach — Systemic Fungicide (Ortiva Top / Vanguish) + Copper Hydroxide'],
    commercialFungicidesNG: [
      { name: 'Ortiva Top', type: 'Systemic Fungicide', price: '₦5,000 – ₦8,500', active: 'Azoxystrobin + Difenoconazole', frequency: 'Apply every 10–14 days' },
      { name: 'Fuzikill Fungicide', type: 'Curative Fungicide', price: '₦2,800 – ₦5,000', active: 'Carbendazim + Mancozeb', frequency: 'Spray upon yellow patch sighting' }
    ],
    preventiveCare: 'Inspect leaf undersides weekly for whiteflies or aphids.'
  },
  'Pepper,_bell___healthy': {
    id: 'pepper_healthy',
    crop: 'Pepper (bell)',
    biologicalName: 'Capsicum annuum',
    name: 'Healthy Pepper Specimen',
    category: 'Healthy',
    severity: 'None',
    isHealthy: true,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod', 'Stem / Vine'],
    description: 'Smooth, deep green leaves and firm pepper pods with no spotting, puckering, or insect damage.',
    symptoms: ['Uniform dark green blade', 'Clean venation', 'Healthy firm pepper pods'],
    organicManagement: ['Apply wood ash around base for potassium booster', 'Maintain soil moisture balance'],
    chemicalManagement: ['No chemical spray necessary.'],
    commercialFungicidesNG: [],
    preventiveCare: 'Inspect undersides of leaves weekly.'
  },

  // --- OKRA & VEGETABLES ---
  'Okra___Leaf_spot': {
    id: 'okra_leaf_spot',
    crop: 'Okra',
    biologicalName: 'Cercospora abelmoschi',
    name: 'Okra Leaf Spot',
    category: 'Fungal Disease',
    severity: 'Moderate',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Fruit / Pod'],
    causes: 'High humidity, heavy rain splash, crowded planting.',
    description: 'Highlight: Okra leaf spot reduces both fruit yield and pod quality. Small dark brown spots expand across leaves.',
    symptoms: ['Small dark spots on leaves', 'Sooty black mold on undersides', 'Reduced fruit pod production'],
    organicManagement: ['Prune old infected lower leaves', 'Ensure wide row spacing'],
    chemicalManagement: ['Treatment Solution: Apply affordable contact fungicide (Emzeb 80 WP) or Glory Fungicide'],
    commercialFungicidesNG: [
      { name: 'Emzeb 80 WP Mancozeb', type: 'Contact Protective', price: '₦2,500 – ₦4,500', active: 'Mancozeb 80%', frequency: 'Spray every 7–10 days' },
      { name: 'Glory Fungicide', type: 'Contact + Systemic', price: '₦3,000 – ₦5,500', active: 'Chlorothalonil', frequency: 'Bi-weekly application' }
    ],
    preventiveCare: 'Pick pods every 2-3 days to encourage continuous growth.'
  },

  // --- RICE (NIGERIAN STAPLE) ---
  'Rice___Rice_blast': {
    id: 'rice_blast',
    crop: 'Rice',
    biologicalName: 'Magnaporthe oryzae',
    name: 'Rice Blast',
    category: 'Fungal Disease',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Leaf', 'Stem / Vine', 'Fruit / Pod'],
    causes: 'Excessive nitrogen fertilizer, high humidity, dew, susceptible varieties.',
    description: 'Spindle-shaped lesions on rice leaves and neck rot on grain panicles (Kebbi, Benue, Ebonyi).',
    symptoms: ['Spindle-shaped lesions with gray centers and reddish-brown borders', 'Neck rot causing blank grain panicles', 'Node blackening'],
    organicManagement: ['Avoid excessive nitrogen fertilization', 'Maintain proper water depth in paddy fields', 'Plant FARO rice varieties (e.g. FARO 44, FARO 52)'],
    chemicalManagement: ['Treatment Solution: Apply Systemic Fungicide (Tricyclazole / Ortiva Top / Funguforce Gold) at tillering and boot stage'],
    commercialFungicidesNG: [
      { name: 'Funguforce Gold 1kg', type: 'Systemic Curative', price: '₦4,500 – ₦8,000', active: 'Azoxystrobin + Difenoconazole', frequency: 'Spray at tillering and boot stage' }
    ],
    preventiveCare: 'Destroy infected rice stubble post-harvest.'
  },

  // --- COCOA (NIGERIAN CASH CROP) ---
  'Cocoa___Black_pod_disease': {
    id: 'cocoa_black_pod',
    crop: 'Cocoa',
    biologicalName: 'Phytophthora megakarya',
    name: 'Cocoa Black Pod Disease',
    category: 'Fungal Disease',
    severity: 'Critical',
    isHealthy: false,
    isNigerianPriority: true,
    plantParts: ['Fruit / Pod', 'Stem / Vine'],
    causes: 'Heavy rainfall, damp shade, rain splash from soil, unpruned canopy.',
    description: 'Rapidly spreading dark brown rot on cocoa pods causing total bean loss in South-West & South-South Nigeria.',
    symptoms: ['Brown spot on pod expanding into total black rot', 'White powdery fungal bloom on pod surface in damp shade', 'Internal mummified cocoa beans'],
    organicManagement: ['Prune shade trees to increase sunlight', 'Remove diseased pods every 14 days and bury them'],
    chemicalManagement: ['Treatment Solution: Apply Copper oxide or Metalaxyl + Mancozeb (Ridomil Gold) spray every 3 weeks during rainy season'],
    commercialFungicidesNG: [
      { name: 'Ridomil Gold 250g', type: 'Systemic Fungicide', price: '₦3,500 – ₦6,500', active: 'Metalaxyl + Mancozeb', frequency: 'Spray every 3 weeks during rains' }
    ],
    preventiveCare: 'Maintain clean weeded farm floor.'
  }
};

export const CROP_SPECIES_LIST = [
  'All Crops',
  'Corn (Maize)',
  'Tomato',
  'Pepper (bell)',
  'Potato',
  'Orange',
  'Soybean',
  'Cassava',
  'Yam',
  'Rice',
  'Cowpea (Beans)',
  'Cocoa',
  'Okra'
];
