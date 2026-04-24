/**
 * ═══════════════════════════════════════════════════════════════
 *  SURVIVAL LOGIC CORE — "Survival OS" Knowledge Base v3.0
 *  Complete Offline Survival Intelligence Engine
 *  Includes Satellite Geolocation help-site database
 * ═══════════════════════════════════════════════════════════════
 */

// ─── BIOME DEFINITIONS ───────────────────────────────────────
export const BIOMES = [
  {
    id: 'tropical_jungle',
    name: 'Tropical Jungle',
    emoji: '🌴',
    color: '#2e7d32',
    gradient: 'linear-gradient(135deg, #1b5e20 0%, #4caf50 100%)',
    description: 'Dense canopy, high humidity, abundant wildlife',
    dangers: ['Venomous snakes', 'Dehydration via sweat', 'Insect-borne diseases', 'Predators'],
    priorities: ['Water', 'Shelter from rain', 'Navigation', 'Insect protection'],
    tips: [
      'Follow rivers downstream — they lead to civilization.',
      'Do NOT drink stagnant water. Filter and boil everything.',
      'Build shelter ABOVE ground to avoid snakes and flooding.',
      'Use large banana/palm leaves for rain collection.',
      'Mark your trail by cutting bark notches on trees.',
      'Avoid brightly colored frogs/insects — they are toxic.',
      'Listen for sounds of civilization: traffic, dogs, roosters.',
      'Bamboo sections can store water and become tools.',
      'Create smoke signals — wet leaves on fire create thick smoke.',
      'Move during cooler hours (dawn/dusk) to conserve energy.'
    ]
  },
  {
    id: 'desert',
    name: 'Desert',
    emoji: '🏜️',
    color: '#e65100',
    gradient: 'linear-gradient(135deg, #bf360c 0%, #ff9800 100%)',
    description: 'Extreme heat, minimal water, vast open terrain',
    dangers: ['Heatstroke', 'Severe dehydration', 'Sandstorms', 'Scorpions & snakes'],
    priorities: ['Water conservation', 'Shade', 'Night travel', 'Signaling'],
    tips: [
      'Travel ONLY at night. Rest in shade during the day.',
      'Cover your entire body — exposed skin accelerates dehydration.',
      'Dig 2 feet into sand at dawn — moisture collects below surface.',
      'Solar still: Dig hole, place container, cover with plastic, put stone in center.',
      'Follow dry riverbeds (wadis) — they lead to water during rain season.',
      'Use a cloth over nose and mouth during sandstorms.',
      'Rocks radiate heat at night — sleep on elevated sand instead.',
      'Urine can be distilled through a solar still in emergencies.',
      'Cacti contain water but many are toxic — only barrel cactus is safe.',
      'Create ground-to-air signals using rocks/contrasting material.'
    ]
  },
  {
    id: 'arctic',
    name: 'Arctic / Snow',
    emoji: '❄️',
    color: '#0288d1',
    gradient: 'linear-gradient(135deg, #01579b 0%, #4fc3f7 100%)',
    description: 'Sub-zero temperatures, whiteout conditions, ice terrain',
    dangers: ['Hypothermia', 'Frostbite', 'Snow blindness', 'Thin ice'],
    priorities: ['Warmth', 'Shelter', 'Calorie intake', 'Signaling'],
    tips: [
      'Build a snow cave or quinzee — snow is an excellent insulator.',
      'NEVER eat snow directly — it lowers core body temperature. Melt it first.',
      'Keep dry at all costs. Wet clothes = death in cold.',
      'Layer clothing and trap air between layers for insulation.',
      'Use charcoal or dark fabric under eyes to prevent snow blindness.',
      'High-calorie food is critical — your body burns 3x more calories in cold.',
      'Dig down to find moving water under ice near rocks.',
      'Fire reflects off a wall of packed snow — build a reflector.',
      'Stamp SOS in snow visible from the air.',
      'Watch for signs of frostbite: numbness, white/grey patches on skin.'
    ]
  },
  {
    id: 'ocean',
    name: 'Open Ocean',
    emoji: '🌊',
    color: '#0d47a1',
    gradient: 'linear-gradient(135deg, #0d253f 0%, #1565c0 100%)',
    description: 'Open water, no land in sight, exposure to elements',
    dangers: ['Dehydration', 'Hypothermia', 'Sharks', 'Sun exposure'],
    priorities: ['Fresh water', 'Staying afloat', 'Signaling', 'Food'],
    tips: [
      'NEVER drink seawater — it accelerates dehydration and kidney failure.',
      'Collect rainwater using any available container or fabric.',
      'Minimize movement to conserve energy and body heat.',
      'Use clothing as shade during the day and insulation at night.',
      'Fish eyes and spinal fluid contain fresh water.',
      'Sea turtles have drinkable blood — only in extreme emergencies.',
      'Trail a line with fabric strips to attract fish.',
      'Use a mirror or any reflective surface to signal ships/aircraft.',
      'Stay with your vessel — it is easier to spot than a person.',
      'Dangle feet in water to cool down but watch for sharks.'
    ]
  },
  {
    id: 'mountain',
    name: 'Mountains',
    emoji: '🏔️',
    color: '#455a64',
    gradient: 'linear-gradient(135deg, #263238 0%, #78909c 100%)',
    description: 'High altitude, thin air, rapid weather changes',
    dangers: ['Altitude sickness', 'Avalanches', 'Falls', 'Hypothermia'],
    priorities: ['Descending to lower altitude', 'Shelter', 'Warmth', 'Water'],
    tips: [
      'Descend if experiencing headaches, nausea, or confusion (altitude sickness).',
      'Always move DOWNHILL to find water and civilization.',
      'Avoid ridgelines during storms — lightning strikes high points.',
      'Rock overhangs provide natural shelter from wind and rain.',
      'Melt snow for water — avoid eating snow directly in cold.',
      'Use switchback patterns when descending steep terrain.',
      'Scree slopes are dangerous — test footing before committing weight.',
      'Start fires in sheltered areas — wind kills fire at altitude.',
      'Follow streams downhill — they merge into rivers near towns.',
      'Watch for sudden weather changes — clouds forming rapidly means storm.'
    ]
  },
  {
    id: 'urban',
    name: 'Urban Ruins',
    emoji: '🏚️',
    color: '#616161',
    gradient: 'linear-gradient(135deg, #212121 0%, #757575 100%)',
    description: 'Post-disaster urban environment, collapsed structures',
    dangers: ['Structural collapse', 'Gas leaks', 'Looters', 'Contaminated water'],
    priorities: ['Safety from structures', 'Clean water', 'Communication', 'Self-defense'],
    tips: [
      'Avoid damaged buildings — aftershocks can cause collapse.',
      'Turn off gas mains if you smell gas. Do NOT light fires.',
      'Tap water may be contaminated — boil or treat before drinking.',
      'Stay away from downed power lines — they can be live.',
      'Use whistle or bang on pipes to signal rescuers if trapped.',
      'Move in groups for safety — lone individuals are targeted.',
      'Stock canned food — it is sealed and safe from contamination.',
      'Know your local emergency shelters and rally points.',
      'Use rubble to construct barriers and shelter.',
      'Carry a dust mask — concrete dust causes respiratory damage.'
    ]
  },
  {
    id: 'swamp',
    name: 'Swamp / Wetlands',
    emoji: '🐊',
    color: '#33691e',
    gradient: 'linear-gradient(135deg, #1b2f00 0%, #558b2f 100%)',
    description: 'Waterlogged terrain, dense vegetation, dangerous wildlife',
    dangers: ['Crocodiles', 'Leeches', 'Quicksand/mud', 'Disease from water'],
    priorities: ['Dry ground', 'Water purification', 'Navigation', 'Insect protection'],
    tips: [
      'NEVER wade through murky water — crocodiles and snakes hide below.',
      'Use a long stick to test ground before stepping.',
      'If caught in quicksand: spread weight, lean back, swim slowly.',
      'Mosquitoes carry malaria — cover all exposed skin, use smoke.',
      'Mangrove roots often have dry elevated areas for shelter.',
      'Do NOT drink swamp water raw — it contains parasites.',
      'Check boots for leeches and insects regularly.',
      'Use moss direction on trees for rough navigation (north-facing in India).',
      'Build raised platforms for sleeping above water level.',
      'Cattail roots are edible when peeled and cooked.'
    ]
  },
  {
    id: 'grassland',
    name: 'Grassland / Plains',
    emoji: '🌾',
    color: '#827717',
    gradient: 'linear-gradient(135deg, #33691e 0%, #c0ca33 100%)',
    description: 'Open flat terrain, extreme sun exposure, limited cover',
    dangers: ['Sun exposure', 'Wildfires', 'No shelter', 'Wildlife'],
    priorities: ['Shade creation', 'Water finding', 'Fire safety', 'Navigation'],
    tips: [
      'Dig a shallow trench and cover with grass/branches for shade shelter.',
      'Look for animal trails — they lead to water sources.',
      'Grass fires spread faster than you can run — move perpendicular to wind.',
      'Dried grass makes excellent tinder for fire-starting.',
      'Termite mounds indicate underground water nearby.',
      'Use tall grass to weave shade hats and ground insulation.',
      'Navigate using the sun: rises in East, sets in West.',
      'Insects swarm near water — follow bees and flies.',
      'Create signals visible from air using contrasting materials.',
      'Beware of tall grass hiding predators — make noise while moving.'
    ]
  }
];

// ─── EXPANDED SURVIVAL GUIDES ────────────────────────────────
export const SURVIVAL_GUIDES = {
  tourniquet: {
    title: "Tourniquet Application",
    category: "medical",
    icon: "🩹",
    steps: [
      "Identify severe arterial bleeding (bright red, pulsing blood).",
      "Find a sturdy, wide material — cloth strip, belt, or strap (2+ inches wide).",
      "Place it 2-3 inches ABOVE the wound, between the wound and the heart.",
      "Wrap tightly around the limb and tie a half-knot.",
      "Place a stick or rigid rod (windlass) on top of the half-knot.",
      "Tie a full knot over the windlass.",
      "Twist the windlass until bleeding STOPS completely.",
      "Secure the windlass in place so it cannot unwind.",
      "MARK the time of application on the patient's forehead or arm.",
      "DO NOT remove the tourniquet — only medical professionals should.",
      "Check for pulse below the tourniquet — there should be NONE."
    ],
    items_needed: ["cloth", "stick", "belt", "string", "bandage", "rope", "strap"]
  },
  fire: {
    title: "Fire Building",
    category: "warmth",
    icon: "🔥",
    steps: [
      "Select a dry, sheltered location away from wind.",
      "Gather TINDER: dry leaves, bark shavings, cotton, paper, char cloth.",
      "Gather KINDLING: small twigs (pencil-thin), dry grass, wood shavings.",
      "Gather FUEL: wrist-thick branches, then arm-thick logs.",
      "Create a TINDER BUNDLE — loosely packed, bird-nest shaped.",
      "Build a 'Teepee' structure with kindling over the tinder bundle.",
      "Ignite tinder using: matches, lighter, ferro rod, bow drill, or lens.",
      "Bow drill method: Spindle in fireboard socket, bow rotates spindle.",
      "Gently blow on ember/spark to feed oxygen into the tinder.",
      "Once kindling catches, gradually add larger fuel pieces.",
      "Maintain fire with consistent fuel — don't smother it.",
      "Keep fuel dry by storing it under shelter near the fire."
    ],
    items_needed: ["wood", "twigs", "leaves", "lighter", "matches", "lens", "glasses", "battery", "steel wool", "bark", "cotton", "paper"]
  },
  water: {
    title: "Water Purification",
    category: "hydration",
    icon: "💧",
    steps: [
      "Locate a water source: stream, river, rainwater, dew, plant transpiration.",
      "PRE-FILTER: Pour through cloth/sand to remove large particles.",
      "BOILING (best method): Rolling boil for 1 minute (3 min above 2000m).",
      "SOLAR DISINFECTION (SODIS): Clear PET bottle in direct sun for 6+ hours.",
      "CHEMICAL: 2 drops unscented bleach per liter. Wait 30 minutes.",
      "IODINE: 5 drops per liter. Wait 30 minutes. Pregnant women avoid.",
      "SOLAR STILL: Dig hole → place container → cover with clear plastic → stone in center.",
      "PLANT TRANSPIRATION: Tie clear bag over leafy tree branch → water collects.",
      "DEW COLLECTION: Drag cloth through grass at dawn, wring into container.",
      "NEVER drink: seawater, urine (unless distilled), or stagnant green water."
    ],
    items_needed: ["bottle", "pot", "fire", "cloth", "sunlight", "plastic", "bleach", "iodine", "container"]
  },
  shelter: {
    title: "Emergency Shelter",
    category: "protection",
    icon: "🏕️",
    steps: [
      "PRIORITY: Protection from wind, rain, ground cold, and sun.",
      "Select location: elevated, dry, near water but above flood line.",
      "LEAN-TO: Prop long branch against tree → lean shorter branches at 45° → cover with leaves.",
      "DEBRIS HUT: Build A-frame with ridgepole → pile leaves/debris 2+ feet thick.",
      "SNOW CAVE: Dig into snowdrift → create sleeping platform above entrance.",
      "TARP SHELTER: Ridge line between trees → drape tarp → stake corners.",
      "Insulate the GROUND — pine needles, leaves, grass prevent heat loss.",
      "Entrance should face AWAY from prevailing wind.",
      "Make shelter SMALL — body heat warms smaller spaces faster.",
      "Leave a vent hole to prevent carbon dioxide buildup if using fire."
    ],
    items_needed: ["tarp", "rope", "branches", "leaves", "knife", "paracord", "poncho"]
  },
  signaling: {
    title: "Rescue Signaling",
    category: "rescue",
    icon: "🆘",
    steps: [
      "INTERNATIONAL DISTRESS: 3 of anything — 3 fires, 3 whistle blasts, 3 mirror flashes.",
      "GROUND SIGNALS: Build large X or SOS visible from air using rocks/logs.",
      "MIRROR SIGNAL: Reflect sunlight toward aircraft. Flash 3 times, pause, repeat.",
      "WHISTLE: 3 short blasts every few minutes. Sound carries further than voice.",
      "FIRE & SMOKE: Wet leaves/grass on fire creates thick visible smoke.",
      "At night: Fire is visible for MILES. Keep signal fire ready to light.",
      "Use bright clothing or tarps spread on the ground for aerial visibility.",
      "Write HELP or SOS in sand, snow, or cleared ground (minimum 10 feet tall).",
      "Stay NEAR your signal location — don't wander when help may come.",
      "Phone: Even without signal, 112 (India) works on any available network."
    ],
    items_needed: ["mirror", "whistle", "fire", "cloth", "stick", "phone"]
  },
  navigation: {
    title: "Navigation Without Compass",
    category: "navigation",
    icon: "🧭",
    steps: [
      "SUN METHOD: Sun rises in East, sets in West. At noon it is due South (Northern Hemisphere).",
      "SHADOW STICK: Place stick in ground → mark shadow tip → wait 15 min → mark again → line is East-West.",
      "STAR METHOD (India): Find Polaris (North Star) — follow Big Dipper's cup edge upward.",
      "WATCH METHOD: Point hour hand at sun. South is halfway between hour hand and 12.",
      "MOSS: Moss typically grows on the NORTH side of trees/rocks (in Northern Hemisphere).",
      "WATER FLOW: In India, most rivers flow East or South toward the coast.",
      "WIND: In India, prevailing winds are Southwest (monsoon) or Northeast.",
      "ANIMAL PATHS: Follow animal trails — they often lead to water and lower ground.",
      "TERRAIN: Travel downhill along ridges — valleys have water and settlements.",
      "Night sky: The crescent moon's horns point roughly East."
    ],
    items_needed: ["stick", "watch", "string"]
  },
  food: {
    title: "Edible Wild Food",
    category: "nutrition",
    icon: "🍃",
    steps: [
      "UNIVERSAL EDIBILITY TEST: Touch plant to wrist → wait 15 min → touch to lip → wait 15 min → taste tiny bit.",
      "SAFE RULE: Avoid plants with milky sap, thorns, bitter taste, or umbrella-shaped flowers.",
      "INSECTS: Crickets, ants, grubs are high protein. Remove legs/wings, cook if possible.",
      "SNARE: Simple loop snare on animal runway with paracord/wire.",
      "FISHING: Improvised hook from safety pin, bone, or thorns.",
      "COCONUT: Husk fiber for cordage, water inside, meat for calories, shell for container.",
      "BAMBOO SHOOTS: Peel outer layers, boil for 20 minutes to remove toxins.",
      "BANANA PLANTS: Heart (inner core) is edible when cooked.",
      "AVOID: Mushrooms (unless 100% certain), red berries, and anything that smells like almonds.",
      "Cook all meat and fish thoroughly — parasites are dangerous."
    ],
    items_needed: ["wire", "string", "knife", "hook", "container", "fire"]
  },
  first_aid: {
    title: "Field First Aid",
    category: "medical",
    icon: "⚕️",
    steps: [
      "CHECK: Scene safety → responsiveness → breathing → pulse.",
      "BLEEDING: Apply direct pressure with clean cloth. Elevate limb above heart.",
      "FRACTURE: Immobilize with splint (straight sticks + cloth wrapping).",
      "BURNS: Cool with clean water for 20 minutes. Cover with clean cloth. Do NOT pop blisters.",
      "SNAKE BITE: Keep calm, immobilize limb, mark bite time. Do NOT suck venom or tourniquet.",
      "HEATSTROKE: Cool body rapidly — shade, wet cloth, fan. Give small sips of water.",
      "HYPOTHERMIA: Remove wet clothing. Warm core first (armpits, neck, groin).",
      "CHOKING: 5 back blows → 5 abdominal thrusts (Heimlich) → repeat.",
      "CPR: 30 chest compressions → 2 rescue breaths → repeat. Push hard, push fast.",
      "SHOCK: Lay patient flat, elevate legs. Keep warm. Talk to them. Monitor breathing."
    ],
    items_needed: ["cloth", "stick", "water", "bandage", "tape", "belt"]
  }
};

// ─── EMERGENCY PROTOCOLS (Expanded) ─────────────────────────
export const SURVIVAL_TIPS = [
  {
    condition: "earthquake",
    title: "Earthquake Protocol",
    icon: "🌍",
    severity: "critical",
    tips: [
      "DROP, COVER, HOLD ON — get under sturdy furniture immediately.",
      "If outside: Move to open area away from buildings, power lines, trees.",
      "If driving: Pull over. Stay in vehicle. Avoid bridges and overpasses.",
      "After shaking: Evacuate buildings. Watch for aftershocks.",
      "Check gas lines and water pipes for damage.",
      "Move to high ground if near coast — tsunamis can follow.",
      "Do NOT use elevators. Use stairs only.",
      "Stay away from damaged buildings — they can collapse in aftershocks."
    ]
  },
  {
    condition: "flood",
    title: "Flood Survival",
    icon: "🌊",
    severity: "critical",
    tips: [
      "Move to HIGHEST ground immediately. Every second counts.",
      "NEVER walk through moving water — 6 inches can knock you down.",
      "NEVER drive through flood water — 2 feet will float a car.",
      "Stay away from power lines and electrical infrastructure.",
      "If trapped in building, go to highest floor. Signal from window.",
      "Boil water after flooding — all water sources are contaminated.",
      "Avoid stagnant flood water — it contains sewage and chemicals.",
      "Flash floods in India are deadliest during monsoon (June-September)."
    ]
  },
  {
    condition: "cyclone",
    title: "Cyclone / Hurricane Protocol",
    icon: "🌀",
    severity: "critical",
    tips: [
      "Board up windows. Move to interior room on lowest floor.",
      "Fill bathtubs and containers with clean water before storm.",
      "Stay away from windows, doors, and outside walls.",
      "If in eye of storm — DO NOT go outside. Second wall is coming.",
      "After storm: Avoid downed power lines and flooded areas.",
      "Indian Cyclone Zones: Bay of Bengal and Arabian Sea coasts.",
      "Stock 72 hours of food, water, medicine, and flashlights.",
      "Move inland if on coast — storm surge kills more than wind."
    ]
  },
  {
    condition: "attack",
    title: "Human Attack Defense",
    icon: "⚔️",
    severity: "high",
    tips: [
      "RUN first. Hide second. Fight ONLY as last resort.",
      "If running: Zigzag pattern. Put obstacles between you and attacker.",
      "If hiding: Lock/barricade doors. Turn off lights and phone sounds.",
      "If fighting: Target vulnerable points — eyes, throat, groin, knees.",
      "Use improvised weapons — chair, bottle, pen, keys between fingers.",
      "Scream loudly and continuously — attackers fear attention.",
      "After escaping: Call 112 (India Emergency). Do not return.",
      "Practice situational awareness — know exits in every room.",
      "Walk with confidence. Attackers target people who look distracted.",
      "If grabbed: Tuck chin to protect throat. Go limp then explode away."
    ]
  },
  {
    condition: "war",
    title: "Buster Call — War Protocol",
    icon: "💣",
    severity: "extreme",
    tips: [
      "Move to basement or interior room on lowest floor IMMEDIATELY.",
      "Stay away from ALL windows — shrapnel is the #1 killer.",
      "Stock minimum 72 hours: water (1 gallon/person/day), food, medicine.",
      "Keep radio (battery powered) for government broadcast updates.",
      "Turn off gas mains. Fill bathtubs with water for flushing/washing.",
      "Establish rally point with family — where to meet if separated.",
      "Keep important documents in waterproof bag ready to grab.",
      "If bombing: Lie flat on ground, cover head, open mouth slightly (pressure).",
      "Move ONLY during ceasefire. Travel in groups. Avoid main roads.",
      "White fabric visible from outside signals civilian status.",
      "Know your nearest embassy/consulate location for evacuation.",
      "Communication may be cut — establish backup plans with family."
    ]
  },
  {
    condition: "wildfire",
    title: "Wildfire Escape Protocol",
    icon: "🔥",
    severity: "critical",
    tips: [
      "Evacuate IMMEDIATELY — wildfires move faster than humans.",
      "Move PERPENDICULAR to the fire's direction, never ahead of it.",
      "If trapped: Get in a body of water. Submerge and breathe through wet cloth.",
      "Cover all exposed skin. Wear long sleeves and wrap face.",
      "Fire moves UPHILL faster — descend if possible.",
      "Avoid canyons and narrow valleys — fire funnels through them.",
      "If in vehicle: Close all vents. Lie below windows on the floor.",
      "After fire passes: Watch for hot spots, weakened trees, and sinkholes."
    ]
  },
  {
    condition: "tsunami",
    title: "Tsunami Emergency",
    icon: "🌊",
    severity: "extreme",
    tips: [
      "If ocean recedes dramatically — TSUNAMI IS COMING. Run to high ground NOW.",
      "Move to at least 100 feet elevation or 2 km inland.",
      "DO NOT wait for official warnings — natural signs are faster.",
      "If caught in water: Grab floating debris. Do NOT swim — ride the current.",
      "Multiple waves come — first is not the biggest. Stay on high ground.",
      "Indian coastline — especially East coast — is tsunami-prone.",
      "After tsunami: Stay away from flood water (contaminated). Avoid buildings.",
      "2004 Indian Ocean tsunami reference: 30 minutes from quake to wave."
    ]
  },
  {
    condition: "landslide",
    title: "Landslide Protocol",
    icon: "⛰️",
    severity: "high",
    tips: [
      "Move PERPENDICULAR to the sliding direction — not downhill.",
      "If unable to escape: Curl into ball and protect your head.",
      "Warning signs: Cracks in ground, tilting trees, rumbling sounds.",
      "Heavy rainfall in hilly areas = high landslide risk.",
      "Indian hotspots: Western Ghats, Himalayas during monsoon.",
      "After landslide: Check for injured. Avoid the slide area — re-slides are common.",
      "Stay away from stream channels — debris flows follow them.",
      "Report broken utility lines to authorities immediately."
    ]
  }
];

// ─── INDIA-SPECIFIC DISASTER DATA ───────────────────────────
export const INDIA_DISASTER_ZONES = {
  regions: [
    { name: "Seismic Zone V (Very High)", areas: "Kashmir, Northeast India, Kutch", risk: "extreme", type: "earthquake" },
    { name: "Seismic Zone IV (High)", areas: "Delhi, Bihar, Andaman & Nicobar", risk: "high", type: "earthquake" },
    { name: "Cyclone Corridor", areas: "Odisha, Andhra Pradesh, Tamil Nadu, Gujarat coast", risk: "extreme", type: "cyclone" },
    { name: "Flood Zones", areas: "Assam, Bihar, UP, Kerala (monsoon)", risk: "high", type: "flood" },
    { name: "Landslide Zones", areas: "Western Ghats, Himalayas, Northeast hills", risk: "high", type: "landslide" },
    { name: "Tsunami Risk", areas: "East Coast (Tamil Nadu to West Bengal), Andaman & Nicobar", risk: "extreme", type: "tsunami" },
    { name: "Wildfire Zones", areas: "Uttarakhand forests, Western Ghats, Central India", risk: "moderate", type: "wildfire" }
  ],
  emergency_numbers: {
    "General Emergency": "112",
    "National Disaster Response Force": "011-26107953",
    "Fire": "101",
    "Ambulance": "102 / 108",
    "Police": "100",
    "Women Helpline": "1091",
    "Child Helpline": "1098",
    "Earthquake / Rescue": "NDRF via 112"
  }
};

// ─── SATELLITE BROADCAST SIMULATOR ──────────────────────────
// Pre-loaded disaster intelligence that works completely offline
export const SATELLITE_BROADCASTS = [
  {
    id: 'navic_001',
    source: 'ISRO NavIC / IRNSS',
    type: 'satellite_status',
    title: 'NavIC Constellation Active',
    message: 'Indian Regional Navigation Satellite System fully operational. 7 satellites providing coverage over Indian subcontinent and 1,500 km beyond.',
    timestamp: Date.now(),
    priority: 'info'
  },
  {
    id: 'imd_001',
    source: 'IMD (India Meteorological Dept)',
    type: 'weather_advisory',
    title: 'Monsoon Season Advisory',
    message: 'Southwest Monsoon active from June to September. Coastal and northeast regions at elevated flood and landslide risk. Pre-position emergency supplies.',
    timestamp: Date.now(),
    priority: 'warning'
  },
  {
    id: 'ndma_001',
    source: 'NDMA (National Disaster Mgmt)',
    type: 'preparedness',
    title: 'Earthquake Preparedness',
    message: 'Seismic Zone V areas: Keep 72-hour emergency kit ready. Secure heavy furniture to walls. Identify safe spots in each room. Practice DROP-COVER-HOLD.',
    timestamp: Date.now(),
    priority: 'advisory'
  },
  {
    id: 'coastguard_001',
    source: 'Indian Coast Guard',
    type: 'maritime_warning',
    title: 'Coastal Safety Alert',
    message: 'Tsunami Early Warning System active. East coast residents: Know your evacuation routes. Move to 100ft elevation within 30 minutes of earthquake felt.',
    timestamp: Date.now(),
    priority: 'warning'
  },
  {
    id: 'army_001',
    source: 'Indian Armed Forces',
    type: 'security_advisory',
    title: 'Border Security Status',
    message: 'Border areas: Keep identity documents accessible. Know nearest army/BSF post location. Follow district administration instructions during tensions.',
    timestamp: Date.now(),
    priority: 'advisory'
  }
];

// ─── RESOURCE MATCHING ENGINE (Expanded) ─────────────────────
export const matchResourcesToActions = (userItems, selectedBiome = null) => {
  const normalizedItems = userItems.map(i => i.toLowerCase().trim());
  const possibleActions = [];

  Object.entries(SURVIVAL_GUIDES).forEach(([key, guide]) => {
    const overlappingItems = guide.items_needed.filter(item =>
      normalizedItems.some(ui => ui.includes(item) || item.includes(ui))
    );

    if (overlappingItems.length > 0) {
      let confidence = overlappingItems.length / guide.items_needed.length;

      // Boost confidence for biome-relevant actions
      if (selectedBiome) {
        const biome = BIOMES.find(b => b.id === selectedBiome);
        if (biome) {
          const biomePriorities = biome.priorities.map(p => p.toLowerCase());
          if (biomePriorities.some(p =>
            guide.category.includes(p) || guide.title.toLowerCase().includes(p)
          )) {
            confidence = Math.min(confidence * 1.3, 1.0);
          }
        }
      }

      possibleActions.push({
        id: key,
        title: guide.title,
        icon: guide.icon,
        category: guide.category,
        confidence,
        matchedItems: overlappingItems
      });
    }
  });

  return possibleActions.sort((a, b) => b.confidence - a.confidence);
};

// ─── OFFLINE AI CHAT ENGINE ─────────────────────────────────
// Rule-based survival assistant that works 100% offline
const KNOWLEDGE_PATTERNS = [
  { keywords: ['water', 'thirsty', 'drink', 'dehydrate'], guide: 'water', response: 'Water is your #1 priority. You can survive 3 days without it. Let me show you purification methods.' },
  { keywords: ['fire', 'cold', 'warm', 'heat', 'freeze'], guide: 'fire', response: 'Fire provides warmth, purification, signaling, and morale. Here\'s how to build one with what you have.' },
  { keywords: ['bleed', 'blood', 'wound', 'cut', 'tourniquet', 'injury'], guide: 'tourniquet', response: 'Stop the bleeding immediately. Apply direct pressure first. For arterial bleeding, you need a tourniquet.' },
  { keywords: ['shelter', 'rain', 'sleep', 'rest', 'camp'], guide: 'shelter', response: 'Shelter is priority #2 after first aid. Exposure kills faster than hunger. Let me guide you.' },
  { keywords: ['help', 'rescue', 'signal', 'sos', 'found', 'helicopter'], guide: 'signaling', response: 'The international distress signal is 3 of anything — 3 fires, 3 whistles, 3 flashes. Stay visible!' },
  { keywords: ['lost', 'direction', 'compass', 'north', 'navigate', 'where'], guide: 'navigation', response: 'Don\'t panic. Use the sun, stars, or shadow stick method to find direction. Follow water downhill.' },
  { keywords: ['hungry', 'food', 'eat', 'starve', 'hunt', 'fish'], guide: 'food', response: 'You can survive 3 weeks without food. Focus on water and shelter first. But here\'s how to forage safely.' },
  { keywords: ['hurt', 'broken', 'fracture', 'burn', 'snake', 'bite', 'first aid', 'cpr'], guide: 'first_aid', response: 'Stay calm. Let me walk you through field first aid step by step.' },
  { keywords: ['earthquake', 'quake', 'shaking'], guide: null, response: 'DROP, COVER, HOLD ON. Get under sturdy furniture. After shaking stops, evacuate. Watch for aftershocks.' },
  { keywords: ['flood', 'drowning', 'rising water'], guide: null, response: 'Move to HIGHEST ground NOW. Never walk through moving flood water. 6 inches can knock you down.' },
  { keywords: ['war', 'bombing', 'missile', 'attack', 'military', 'buster call'], guide: null, response: 'Go to basement or interior room. Stay away from windows. Stock 72 hours of supplies. White fabric signals civilian.' },
];

export const offlineAIRespond = (userMessage) => {
  const msg = userMessage.toLowerCase();

  for (const pattern of KNOWLEDGE_PATTERNS) {
    if (pattern.keywords.some(kw => msg.includes(kw))) {
      return {
        text: pattern.response,
        guideKey: pattern.guide,
        guide: pattern.guide ? SURVIVAL_GUIDES[pattern.guide] : null
      };
    }
  }

  return {
    text: "I understand you need help. Tell me about your situation — are you injured, lost, cold, thirsty, or in danger? I'll give you step-by-step survival instructions based on what you tell me.",
    guideKey: null,
    guide: null
  };
};

// ─── HELP SITES DATABASE (INDIA) ───────────────────────────
export const HELP_SITES = [
  { id: 'delhi_res', name: 'National Emergency Response Hub', lat: 28.6139, lng: 77.2090, type: 'hq', desc: 'Central Command for Disaster Management' },
  { id: 'mum_ndrf', name: 'NDRF Base Mumbai', lat: 19.0760, lng: 72.8777, type: 'campsite', desc: 'Coastal Relief & Rescue Base' },
  { id: 'kol_ref', name: 'Kolkata Shelter Node', lat: 22.5726, lng: 88.3639, type: 'campsite', desc: 'Flood Response Center' },
  { id: 'chen_shel', name: 'Chennai Cyclone Shelter', lat: 13.0827, lng: 80.2707, type: 'shelter', desc: 'Coastal Cyclone Refuge' },
  { id: 'bang_med', name: 'Bangalore Medical Relief', lat: 12.9716, lng: 77.5946, type: 'medical', desc: 'Medical Supply & Triage Center' },
  { id: 'guw_hill', name: 'Guwahati Hill Rescue', lat: 26.1445, lng: 91.7362, type: 'campsite', desc: 'Landslide Response HQ' },
  { id: 'kash_base', name: 'Srinagar High-Altitude Post', lat: 34.0837, lng: 74.7973, type: 'base', desc: 'Cold Weather Survival Station' },
  { id: 'kutch_shel', name: 'Kutch Seismic Bunker', lat: 23.2420, lng: 69.6669, type: 'shelter', desc: 'Earthquake Proof Command Post' }
];

// ─── GEOLOCATION UTILITIES ─────────────────────────────────
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

export const getBearing = (lat1, lon1, lat2, lon2) => {
  const y = Math.sin((lon2 - lon1) * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180);
  const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
            Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos((lon2 - lon1) * Math.PI / 180);
  const brng = Math.atan2(y, x) * 180 / Math.PI;
  return (brng + 360) % 360;
};

export const findNearestHelpSite = (userLat, userLng) => {
  let nearest = null;
  let minDistance = Infinity;

  HELP_SITES.forEach(site => {
    const dist = calculateDistance(userLat, userLng, site.lat, site.lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = { ...site, distance: dist };
    }
  });

  if (nearest) {
    nearest.bearing = getBearing(userLat, userLng, nearest.lat, nearest.lng);
  }

  return nearest;
};
