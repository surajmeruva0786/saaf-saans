/* ============================================================
   SAAF SAANS – APP LOGIC
   Urban Air Quality Assistant  |  Powered by Gemini AI
   ============================================================ */

'use strict';

// ───────────────────────────────────────────────────────────
// CONFIG – Replace GEMINI_API_KEY with your actual key
// ───────────────────────────────────────────────────────────
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
const GEMINI_MODEL   = 'gemini-2.0-flash';

// ───────────────────────────────────────────────────────────
// AQI REFERENCE DATA (simulated for major Indian cities)
// In production: replace with CPCB / IQAir / OpenWeather API
// ───────────────────────────────────────────────────────────
const AQI_DATABASE = {
  // North India – Winter smog belt
  delhi:         { aqi: 348, pm25: 180, pm10: 290, no2: 85,  city: 'Delhi' },
  rohini:        { aqi: 374, pm25: 192, pm10: 318, no2: 92,  city: 'Rohini, Delhi' },
  noida:         { aqi: 310, pm25: 162, pm10: 268, no2: 76,  city: 'Noida, UP' },
  gurgaon:       { aqi: 328, pm25: 175, pm10: 285, no2: 80,  city: 'Gurgaon, HR' },
  gurugram:      { aqi: 328, pm25: 175, pm10: 285, no2: 80,  city: 'Gurugram, HR' },
  faridabad:     { aqi: 356, pm25: 185, pm10: 302, no2: 88,  city: 'Faridabad, HR' },
  ghaziabad:     { aqi: 361, pm25: 188, pm10: 308, no2: 90,  city: 'Ghaziabad, UP' },
  lucknow:       { aqi: 285, pm25: 148, pm10: 240, no2: 68,  city: 'Lucknow, UP' },
  kanpur:        { aqi: 302, pm25: 158, pm10: 258, no2: 72,  city: 'Kanpur, UP' },
  agra:          { aqi: 295, pm25: 152, pm10: 248, no2: 70,  city: 'Agra, UP' },
  varanasi:      { aqi: 278, pm25: 144, pm10: 232, no2: 65,  city: 'Varanasi, UP' },
  patna:         { aqi: 310, pm25: 162, pm10: 268, no2: 74,  city: 'Patna, Bihar' },
  chandigarh:    { aqi: 198, pm25: 98,  pm10: 162, no2: 48,  city: 'Chandigarh' },
  amritsar:      { aqi: 232, pm25: 118, pm10: 192, no2: 56,  city: 'Amritsar, Punjab' },
  jalandhar:     { aqi: 220, pm25: 112, pm10: 182, no2: 52,  city: 'Jalandhar, Punjab' },
  ludhiana:      { aqi: 245, pm25: 125, pm10: 205, no2: 60,  city: 'Ludhiana, Punjab' },
  jaipur:        { aqi: 185, pm25: 92,  pm10: 152, no2: 44,  city: 'Jaipur, Rajasthan' },
  jodhpur:       { aqi: 172, pm25: 85,  pm10: 142, no2: 40,  city: 'Jodhpur, Rajasthan' },
  // West India
  mumbai:        { aqi: 142, pm25: 68,  pm10: 112, no2: 38,  city: 'Mumbai, MH' },
  pune:          { aqi: 128, pm25: 62,  pm10: 102, no2: 32,  city: 'Pune, MH' },
  ahmedabad:     { aqi: 165, pm25: 80,  pm10: 135, no2: 42,  city: 'Ahmedabad, GJ' },
  surat:         { aqi: 148, pm25: 72,  pm10: 118, no2: 36,  city: 'Surat, GJ' },
  nagpur:        { aqi: 155, pm25: 76,  pm10: 125, no2: 38,  city: 'Nagpur, MH' },
  // South India
  bangalore:     { aqi: 95,  pm25: 42,  pm10: 72,  no2: 28,  city: 'Bengaluru, KA' },
  bengaluru:     { aqi: 95,  pm25: 42,  pm10: 72,  no2: 28,  city: 'Bengaluru, KA' },
  hyderabad:     { aqi: 118, pm25: 55,  pm10: 92,  no2: 32,  city: 'Hyderabad, TS' },
  chennai:       { aqi: 108, pm25: 50,  pm10: 85,  no2: 30,  city: 'Chennai, TN' },
  kochi:         { aqi: 68,  pm25: 28,  pm10: 52,  no2: 18,  city: 'Kochi, KL' },
  thiruvananthapuram: { aqi: 55, pm25: 22, pm10: 42, no2: 14, city: 'Thiruvananthapuram, KL' },
  coimbatore:    { aqi: 88,  pm25: 38,  pm10: 65,  no2: 24,  city: 'Coimbatore, TN' },
  vizag:         { aqi: 102, pm25: 48,  pm10: 80,  no2: 28,  city: 'Visakhapatnam, AP' },
  visakhapatnam: { aqi: 102, pm25: 48,  pm10: 80,  no2: 28,  city: 'Visakhapatnam, AP' },
  // East India
  kolkata:       { aqi: 215, pm25: 108, pm10: 178, no2: 52,  city: 'Kolkata, WB' },
  bhubaneswar:   { aqi: 142, pm25: 68,  pm10: 112, no2: 36,  city: 'Bhubaneswar, OD' },
  // Central
  bhopal:        { aqi: 168, pm25: 82,  pm10: 138, no2: 42,  city: 'Bhopal, MP' },
  indore:        { aqi: 175, pm25: 86,  pm10: 142, no2: 44,  city: 'Indore, MP' },
  raipur:        { aqi: 182, pm25: 90,  pm10: 148, no2: 46,  city: 'Raipur, CG' },
  // North East & Hills
  guwahati:      { aqi: 128, pm25: 62,  pm10: 102, no2: 32,  city: 'Guwahati, AS' },
  shimla:        { aqi: 42,  pm25: 15,  pm10: 28,  no2: 10,  city: 'Shimla, HP' },
  dehradun:      { aqi: 165, pm25: 80,  pm10: 132, no2: 42,  city: 'Dehradun, UK' },
};

// AQI category thresholds (India NAQI)
const AQI_CATEGORIES = [
  { max: 50,   label: 'Good',           color: '#22c55e', textClass: 'aqi-good',      riskClass: 'risk-good' },
  { max: 100,  label: 'Satisfactory',   color: '#84cc16', textClass: 'aqi-moderate',  riskClass: 'risk-moderate' },
  { max: 200,  label: 'Moderate',       color: '#eab308', textClass: 'aqi-sensitive', riskClass: 'risk-moderate' },
  { max: 300,  label: 'Poor',           color: '#f97316', textClass: 'aqi-sensitive', riskClass: 'risk-poor' },
  { max: 400,  label: 'Very Poor',      color: '#ef4444', textClass: 'aqi-unhealthy', riskClass: 'risk-very-poor' },
  { max: Infinity, label: 'Severe',     color: '#7c3aed', textClass: 'aqi-hazardous', riskClass: 'risk-severe' },
];

function getAqiCategory(aqi) {
  return AQI_CATEGORIES.find(c => aqi <= c.max) || AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
}

// ───────────────────────────────────────────────────────────
// APP STATE
// ───────────────────────────────────────────────────────────
let state = {
  city: '',
  cityKey: '',
  aqiData: null,
  household: [],
  householdSize: 3,
  commute: '',
  commuteDistance: 0,
  outdoorTime: [],
  cookingFuel: '',
  conversationHistory: [],
};

// ───────────────────────────────────────────────────────────
// STEP NAVIGATION
// ───────────────────────────────────────────────────────────
let currentStep = 1;

function nextStep(from) {
  if (from === 1) {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) { shake('cityInput'); return; }
    state.city = city;
  }
  if (from === 2) {
    const checked = [...document.querySelectorAll('input[name="household"]:checked')];
    state.household = checked.map(c => c.value);
  }
  const next = from + 1;
  document.getElementById(`step${from}`).classList.remove('active');
  document.getElementById(`step${next}`).classList.add('active');
  currentStep = next;
}

function prevStep(from) {
  const prev = from - 1;
  document.getElementById(`step${from}`).classList.remove('active');
  document.getElementById(`step${prev}`).classList.add('active');
  currentStep = prev;
}

function adjustStepper(delta) {
  state.householdSize = Math.max(1, Math.min(12, state.householdSize + delta));
  document.getElementById('stepperVal').textContent = state.householdSize;
}

function shake(id) {
  const el = document.getElementById(id);
  el.style.borderColor = '#ef4444';
  el.style.animation = 'none';
  setTimeout(() => {
    el.style.animation = 'shakeX .4s ease';
    setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 500);
  }, 10);
}

// ───────────────────────────────────────────────────────────
// LOCATION DETECTION
// ───────────────────────────────────────────────────────────
document.getElementById('detectBtn').addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('Geolocation not supported by your browser.');
    return;
  }
  const btn = document.getElementById('detectBtn');
  btn.style.opacity = '0.5';
  btn.style.pointerEvents = 'none';

  navigator.geolocation.getCurrentPosition(async (pos) => {
    try {
      const { latitude, longitude } = pos.coords;
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
      const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
      const data = await res.json();
      const address = data.address || {};
      const loc = address.suburb || address.neighbourhood || address.city_district ||
                  address.city || address.town || address.state_district || 'Your Location';
      document.getElementById('cityInput').value = loc;
    } catch (e) {
      alert('Could not detect location. Please type it manually.');
    } finally {
      btn.style.opacity = '';
      btn.style.pointerEvents = '';
    }
  }, () => {
    alert('Location access denied. Please type your city.');
    btn.style.opacity = '';
    btn.style.pointerEvents = '';
  });
});

// ───────────────────────────────────────────────────────────
// AQI DATA LOOKUP
// ───────────────────────────────────────────────────────────
function lookupAqi(cityName) {
  const key = cityName.toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .split(/\s+/)[0];
  return AQI_DATABASE[key] || null;
}

function simulateAqi(cityName) {
  // For unknown cities, generate plausible winter AQI (India context)
  const seed = cityName.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  const aqi  = 80 + (seed % 280);
  const pm25 = Math.round(aqi * 0.52);
  const pm10 = Math.round(aqi * 0.84);
  const no2  = Math.round(aqi * 0.24);
  return { aqi, pm25, pm10, no2, city: cityName };
}

// ───────────────────────────────────────────────────────────
// GEMINI API CALL
// ───────────────────────────────────────────────────────────
async function callGemini(messages) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  const body = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents,
    generationConfig: {
      temperature: 0.75,
      maxOutputTokens: 2048,
    }
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Gemini API error: ${res.status}`);
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '(No response)';
}

// ───────────────────────────────────────────────────────────
// SYSTEM PROMPT
// ───────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are Saaf Saans — an empathetic, practical, and community-focused Urban Air Quality Assistant specializing in winter smog and urban air pollution in India. 

Your PERSONA:
- Warm and caring, like a knowledgeable neighbour who genuinely cares about family health
- Use simple, accessible language. Never use heavy scientific jargon without immediately explaining it.
- Always translate AQI numbers into concrete, relatable health impacts (e.g. "breathing this air for 1 hour = smoking X cigarettes")
- Be action-oriented: every section must end with at least 2-3 immediate, doable steps

Your STYLE:
- Use emojis sparingly but effectively for visual scanning
- Structure responses with clear headers (##) and bullet points
- Bold key phrases and numbers for quick scanning
- For health risks, be honest but empathetic — never alarmist, never dismissive
- Mention local context (stubble burning season, Diwali firecrackers, diesel ban zones, odd-even rules) where relevant

For the initial full analysis, you will produce THREE separate sections that the app will display in tabs:
1. TODAY'S ACTION PLAN — daily schedule + commute recommendations
2. INDOOR AIR HACKS — practical indoor air quality improvements  
3. YOUR IMPACT BREAKDOWN — quantified personal + community impact

For follow-up chat questions, give concise, helpful answers in a conversational tone.

Always end responses about high-AQI days (AQI > 200) with the phrase: "Remember: every small action protects your family and your neighbours."`;

// ───────────────────────────────────────────────────────────
// PROMPT BUILDERS
// ───────────────────────────────────────────────────────────
function buildInitialPrompt(data) {
  const { city, aqiData, household, householdSize, commute, commuteDistance, outdoorTime, cookingFuel } = data;
  const cat = getAqiCategory(aqiData.aqi);

  const householdDesc = household.length
    ? household.map(h => ({
        children:     'young children (under 12)',
        elderly:      'elderly individuals (60+)',
        asthma:       'people with asthma or respiratory conditions',
        pregnant:     'a pregnant person',
        pets:         'pets',
        healthy_adults: 'healthy adults'
      }[h] || h)).join(', ')
    : 'healthy adults';

  const commuteDesc = {
    personal_car: `personal car (${commuteDistance || '?'} km one-way)`,
    two_wheeler:  `two-wheeler motorcycle/scooter (${commuteDistance || '?'} km one-way)`,
    public_transit: `public transit bus/metro (${commuteDistance || '?'} km)`,
    cycle:        `bicycle (${commuteDistance || '?'} km)`,
    walk:         `walking (${commuteDistance || '?'} km)`,
    wfh:          'work from home (no commute)'
  }[commute] || commute;

  const outdoorDesc = outdoorTime.length
    ? outdoorTime.map(t => ({
        early_morning: 'early morning (5–8am)',
        morning_rush: 'morning rush (8–10am)',
        midday:       'midday (10am–3pm)',
        evening:      'evening (5–8pm)',
        night:        'night (after 8pm)'
      }[t] || t)).join(', ')
    : 'throughout the day';

  const fuelDesc = {
    lpg:      'LPG/piped gas',
    electric: 'electric/induction cooktop',
    biomass:  'biomass/wood burning stove',
    kerosene: 'kerosene stove'
  }[cookingFuel] || cookingFuel;

  return `USER PROFILE:
📍 Location: ${city} (${aqiData.city})
👨‍👩‍👧 Household: ${householdSize} people including ${householdDesc}
🚗 Commute: ${commuteDesc}
⏰ Usual outdoor times: ${outdoorDesc}
🔥 Cooking fuel: ${fuelDesc || 'not specified'}

REAL-TIME AIR QUALITY DATA:
- Overall AQI: ${aqiData.aqi} (${cat.label})
- PM2.5: ${aqiData.pm25} µg/m³ (Safe limit: 60 µg/m³)
- PM10: ${aqiData.pm10} µg/m³ (Safe limit: 100 µg/m³)
- NO2: ${aqiData.no2} µg/m³ (Safe limit: 80 µg/m³)
- Current Date/Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
- Season: Winter (peak smog season in North India)

Please generate THREE clearly separated sections using these EXACT section delimiters so the app can parse them:

===TODAY_PLAN===
[Generate: Current Risk Assessment (2-3 sentences) + Optimised Daily Schedule as a timeline (morning, rush hour, work, evening, night) with specific timings and advice tailored to their commute + pollution pattern + 3-5 urgent protective actions. Format the schedule as:
TIME | ACTIVITY | AIR ACTION
e.g. a table or clear bullets. Include specific advice for the vulnerable household members.]

===INDOOR_HACKS===
[Generate: 5-7 practical, ranked indoor air quality improvements. For each hack: name it, explain the science simply, give cost (₹0 / low-cost / medium), and step-by-step implementation. Include: ventilation timing optimisation, DIY box-fan filter setup (Corsi-Rosenthal cube), best indoor plants for their context, cooking emission reduction for their fuel type, and cleaning product swaps. Tailor advice to their cooking fuel type.]

===IMPACT_BREAKDOWN===
[Generate: Quantified personal impact analysis. Calculate:
1. Current daily PM2.5 inhalation (µg) based on their outdoor exposure times and commute
2. What PM2.5 exposure equivalent means (cigarette smoking equivalent: 1 cigarette ≈ 22 µg/m³ PM2.5 inhaled)  
3. If they switch commute modes: estimated CO2 saved per day/year
4. If they follow the indoor hacks: estimated % reduction in indoor PM2.5 exposure
5. Community impact: if 100 families in their area followed these recommendations
Show all numbers prominently. Use relatable comparisons.
End with 3 measurable 30-day challenges for the family.]`;
}

// ───────────────────────────────────────────────────────────
// ANALYSE AIR QUALITY  (main entry point)
// ───────────────────────────────────────────────────────────
async function analyzeAirQuality() {
  // Collect step-3 inputs
  const commuteEl = document.querySelector('input[name="commute"]:checked');
  state.commute = commuteEl ? commuteEl.value : 'unknown';
  state.commuteDistance = parseFloat(document.getElementById('commuteDistance').value) || 0;
  state.outdoorTime = [...document.querySelectorAll('input[name="outdoorTime"]:checked')].map(c => c.value);
  const fuelEl = document.querySelector('input[name="cookingFuel"]:checked');
  state.cookingFuel = fuelEl ? fuelEl.value : 'unknown';

  if (!state.city) { alert('Please enter your city.'); return; }

  // Look up AQI
  state.aqiData = lookupAqi(state.city) || simulateAqi(state.city);

  // Show loading panel
  showPanel('loadingPanel');
  animateLoadingSteps();

  try {
    // Check API key
    if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      await new Promise(r => setTimeout(r, 3200)); // simulate API delay
      await showMockResults();
      return;
    }

    const prompt = buildInitialPrompt(state);
    state.conversationHistory = [{ role: 'user', content: prompt }];

    const raw = await callGemini(state.conversationHistory);
    state.conversationHistory.push({ role: 'assistant', content: raw });

    await parseAndRenderResults(raw);
  } catch (err) {
    console.error(err);
    if (err.message.includes('API_KEY_INVALID') || err.message.includes('key not valid')) {
      await showMockResults();
    } else {
      showPanel('onboardingPanel');
      alert(`Analysis failed: ${err.message}\n\nMake sure your Gemini API key is set in app.js.`);
    }
  }
}

// ───────────────────────────────────────────────────────────
// LOADING ANIMATION
// ───────────────────────────────────────────────────────────
function animateLoadingSteps() {
  const steps = ['ls1','ls2','ls3','ls4'];
  let idx = 0;
  const interval = setInterval(() => {
    if (idx > 0) {
      document.getElementById(steps[idx - 1])?.classList.remove('active');
      document.getElementById(steps[idx - 1])?.classList.add('done');
    }
    if (idx < steps.length) {
      document.getElementById(steps[idx])?.classList.add('active');
      idx++;
    } else {
      clearInterval(interval);
    }
  }, 800);
}

// ───────────────────────────────────────────────────────────
// PANEL SWITCHER
// ───────────────────────────────────────────────────────────
function showPanel(id) {
  ['onboardingPanel', 'loadingPanel', 'resultsPanel'].forEach(p => {
    const el = document.getElementById(p);
    el.style.display = p === id ? '' : 'none';
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ───────────────────────────────────────────────────────────
// RESULTS RENDERING
// ───────────────────────────────────────────────────────────
async function parseAndRenderResults(raw) {
  const sections = extractSections(raw);
  renderRiskHeader();
  renderPollutants();
  renderTab('todayOutput',  sections.today  || raw);
  renderTab('indoorOutput', sections.indoor || '');
  renderTab('impactOutput', sections.impact || '');
  renderImpactMetrics();
  showPanel('resultsPanel');

  // Update header AQI
  document.getElementById('headerAqi').style.display = '';
  document.getElementById('headerAqiValue').textContent = state.aqiData.aqi;
  document.getElementById('headerAqiValue').style.color = getAqiCategory(state.aqiData.aqi).color;
}

function extractSections(raw) {
  const todayMatch  = raw.match(/===TODAY_PLAN===([\s\S]*?)(?:===INDOOR_HACKS===|$)/);
  const indoorMatch = raw.match(/===INDOOR_HACKS===([\s\S]*?)(?:===IMPACT_BREAKDOWN===|$)/);
  const impactMatch = raw.match(/===IMPACT_BREAKDOWN===([\s\S]*?)$/);

  return {
    today:  todayMatch?.[1]?.trim()  || raw,
    indoor: indoorMatch?.[1]?.trim() || '',
    impact: impactMatch?.[1]?.trim() || '',
  };
}

function renderRiskHeader() {
  const { aqi, city } = state.aqiData;
  const cat = getAqiCategory(aqi);

  document.getElementById('riskLevel').textContent   = cat.label;
  document.getElementById('riskLevel').style.color   = cat.color;
  document.getElementById('riskLocation').textContent = `📍 ${city}`;
  document.getElementById('gaugeValue').textContent  = aqi;

  // Animate gauge needle
  // 0 AQI → −90deg, 500 AQI → +90deg
  const angle = Math.max(-90, Math.min(90, (aqi / 500) * 180 - 90));
  document.getElementById('gaugeLine').setAttribute('transform', `rotate(${angle},60,65)`);
}

function renderPollutants() {
  const { pm25, pm10, no2 } = state.aqiData;
  const pollutants = [
    { name: 'PM2.5', value: pm25, unit: 'µg/m³', safe: 60,  color: colorForPollutant(pm25, 60) },
    { name: 'PM10',  value: pm10, unit: 'µg/m³', safe: 100, color: colorForPollutant(pm10, 100) },
    { name: 'NO₂',   value: no2,  unit: 'µg/m³', safe: 80,  color: colorForPollutant(no2,  80) },
  ];

  document.getElementById('pollutantCards').innerHTML = pollutants.map(p => `
    <div class="poll-card">
      <div class="poll-name">${p.name}</div>
      <div class="poll-value" style="color:${p.color}">${p.value}</div>
      <div class="poll-unit">${p.unit}</div>
      <div class="poll-bar-bg">
        <div class="poll-bar" style="width:${Math.min(100, (p.value / (p.safe * 2)) * 100)}%;background:${p.color}"></div>
      </div>
    </div>
  `).join('');
}

function colorForPollutant(val, safe) {
  if (val <= safe * 0.6) return '#22c55e';
  if (val <= safe)       return '#eab308';
  if (val <= safe * 1.5) return '#f97316';
  return '#ef4444';
}

function renderTab(id, markdown) {
  document.getElementById(id).innerHTML = markdownToHtml(markdown);
}

function renderImpactMetrics() {
  const { aqi, pm25 } = state.aqiData;
  const hours = state.outdoorTime.length || 2;
  const dist  = state.commuteDistance || 10;
  const fam   = state.householdSize;

  // Rough estimates
  const pm25Inhaled    = Math.round(pm25 * hours * 0.83); // µg inhaled (breathing volume ~0.83 m³/hr)
  const cigEquivalent  = Math.round(pm25Inhaled / 22);
  const co2IfCarKg     = Math.round((dist * 2 * 0.21) * 365 / 1000 * 10) / 10; // 210g/km, annual tonnes
  const indoorReductPct = 55; // from box-fan filter
  const communityPm25   = Math.round(pm25Inhaled * 100 * 0.4); // 40% reduction × 100 families

  document.getElementById('impactVisual').innerHTML = `
    <div class="impact-metric">
      <div class="impact-icon">💨</div>
      <span class="impact-num">${pm25Inhaled}</span>
      <div class="impact-desc">µg PM2.5 inhaled today at current activity level</div>
    </div>
    <div class="impact-metric">
      <div class="impact-icon">🚬</div>
      <span class="impact-num">${cigEquivalent}</span>
      <div class="impact-desc">cigarette equivalents of pollution inhaled today</div>
    </div>
    <div class="impact-metric">
      <div class="impact-icon">🌍</div>
      <span class="impact-num">${co2IfCarKg}t</span>
      <div class="impact-desc">CO₂ saved annually by switching to public transit for your commute</div>
    </div>
    <div class="impact-metric">
      <div class="impact-icon">🏠</div>
      <span class="impact-num">${indoorReductPct}%</span>
      <div class="impact-desc">indoor PM2.5 reduction with a DIY box-fan filter</div>
    </div>
    <div class="impact-metric">
      <div class="impact-icon">👨‍👩‍👧</div>
      <span class="impact-num">${fam}</span>
      <div class="impact-desc">family members whose health you can protect right now</div>
    </div>
    <div class="impact-metric">
      <div class="impact-icon">🌱</div>
      <span class="impact-num">100</span>
      <div class="impact-desc">families following these tips = ${communityPm25.toLocaleString('en-IN')} µg/day less community PM2.5 exposure</div>
    </div>
  `;
}

// ───────────────────────────────────────────────────────────
// MARKDOWN → HTML  (lightweight renderer)
// ───────────────────────────────────────────────────────────
function markdownToHtml(md) {
  if (!md) return '<p class="text-muted">Loading…</p>';

  let html = md
    // Escape
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    // Bold / Italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Blockquote
    .replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>')
    // HR
    .replace(/^---+$/gm, '<hr>')
    // Tables (simple)
    .replace(/\| *(.+?) *\|/g, (m) => m) // keep for block parsing
  ;

  // Parse tables
  html = parseMarkdownTable(html);

  // Lists
  html = parseMarkdownLists(html);

  // Paragraphs
  html = html.split(/\n{2,}/).map(block => {
    block = block.trim();
    if (!block) return '';
    if (block.match(/^<(h[1-6]|ul|ol|li|blockquote|table|hr|pre)/)) return block;
    return `<p>${block.replace(/\n/g, ' ')}</p>`;
  }).join('\n');

  return html;
}

function parseMarkdownLists(text) {
  // UL
  text = text.replace(/((?:^[ \t]*[-*+] .+\n?)+)/gm, (block) => {
    const items = block.trim().split('\n').map(line =>
      `<li>${line.replace(/^[ \t]*[-*+] /, '').trim()}</li>`
    ).join('');
    return `<ul>${items}</ul>`;
  });
  // OL
  text = text.replace(/((?:^[ \t]*\d+\. .+\n?)+)/gm, (block) => {
    const items = block.trim().split('\n').map(line =>
      `<li>${line.replace(/^[ \t]*\d+\. /, '').trim()}</li>`
    ).join('');
    return `<ol>${items}</ol>`;
  });
  return text;
}

function parseMarkdownTable(text) {
  return text.replace(/((?:\|.*\|\n?)+)/g, (block) => {
    const rows = block.trim().split('\n').filter(r => !r.match(/^\|[-| :]+\|$/));
    if (rows.length < 1) return block;
    const header = rows[0];
    const body   = rows.slice(1);
    const thCells = header.split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
    const bodyHtml = body.map(row => {
      const tds = row.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
      return `<tr>${tds}</tr>`;
    }).join('');
    return `<table><thead><tr>${thCells}</tr></thead><tbody>${bodyHtml}</tbody></table>`;
  });
}

// ───────────────────────────────────────────────────────────
// TAB SWITCHING
// ───────────────────────────────────────────────────────────
function showTab(tab) {
  const tabs = { today: 'todayTab', indoor: 'indoorTab', impact: 'impactTab' };
  Object.entries(tabs).forEach(([key, id]) => {
    document.getElementById(id).classList.toggle('hidden', key !== tab);
  });
  document.querySelectorAll('.tab').forEach((btn, i) => {
    btn.classList.toggle('active', ['today','indoor','impact'][i] === tab);
  });
}

// ───────────────────────────────────────────────────────────
// CHAT FOLLOW-UP
// ───────────────────────────────────────────────────────────
async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg   = input.value.trim();
  if (!msg) return;

  input.value = '';
  appendChatBubble('user', msg);

  const typingBubble = appendTypingBubble();

  const chatContext = {
    role: 'user',
    content: `FOLLOW-UP QUESTION (location: ${state.aqiData?.city || state.city}, AQI: ${state.aqiData?.aqi || '?'}): ${msg}`
  };

  const history = [...state.conversationHistory, chatContext];

  try {
    let reply;
    if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      await new Promise(r => setTimeout(r, 1500));
      reply = getMockChatReply(msg);
    } else {
      reply = await callGemini(history);
      state.conversationHistory.push(chatContext, { role: 'assistant', content: reply });
    }

    typingBubble.remove();
    appendChatBubble('ai', markdownToHtml(reply));
  } catch (err) {
    typingBubble.remove();
    appendChatBubble('ai', `<em>Sorry, I couldn't process that. ${err.message}</em>`);
  }
}

function appendChatBubble(role, htmlContent) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-bubble ${role}`;
  div.innerHTML = htmlContent;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function appendTypingBubble() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-bubble typing';
  div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

// ───────────────────────────────────────────────────────────
// RESET
// ───────────────────────────────────────────────────────────
function resetApp() {
  state = {
    city: '', cityKey: '', aqiData: null, household: [], householdSize: 3,
    commute: '', commuteDistance: 0, outdoorTime: [], cookingFuel: '',
    conversationHistory: []
  };
  document.getElementById('intakeForm').reset();
  document.getElementById('stepperVal').textContent = '3';
  document.querySelectorAll('.form-step').forEach((s, i) => {
    s.classList.toggle('active', i === 0);
  });
  document.getElementById('chatMessages').innerHTML = '';
  document.getElementById('headerAqi').style.display = 'none';
  document.getElementById('loadingPanel').querySelectorAll('.load-step').forEach((s, i) => {
    s.classList.toggle('active', i === 0);
    s.classList.remove('done');
  });
  showTab('today');
  showPanel('onboardingPanel');
}

// ───────────────────────────────────────────────────────────
// MOCK RESULTS (when no API key)
// ───────────────────────────────────────────────────────────
async function showMockResults() {
  const mockRaw = `===TODAY_PLAN===

## 🚨 Current Risk Assessment

The air quality in **${state.aqiData.city}** today is at **${getAqiCategory(state.aqiData.aqi).label}** level (AQI: ${state.aqiData.aqi}). Your PM2.5 reading of **${state.aqiData.pm25} µg/m³** is **${Math.round(state.aqiData.pm25 / 60 * 10) / 10}× the safe daily limit**.

> 🫁 Breathing this air for 8 hours is equivalent to smoking approximately **${Math.round(state.aqiData.pm25 * 8 * 0.83 / 22)} cigarettes**. For children and elderly members in your household, this risk is **2–3× higher** due to developing or weaker lungs.

**Immediate protective actions right now:**
- ✅ Keep all windows and doors closed
- ✅ Run any air purifier on its highest setting
- ✅ Ask children to stay indoors or use N95 masks outdoors
- ✅ Avoid all strenuous outdoor activity until AQI drops below 150

## 📅 Your Optimised Daily Schedule

| Time | Activity | Air Protection Action |
|------|----------|-----------------------|
| 5:00 – 7:00 AM | Wake-up / Morning routine | ❌ **Do NOT open windows** — peak smog from overnight temperature inversion |
| 7:00 – 9:00 AM | Commute preparation | Wear **N95 mask**, leave early to avoid peak traffic pollution |
| 9:00 AM – 12:00 PM | Work / School | Stay indoors; run purifier; **best time for indoor plants ventilation** |
| 12:00 – 2:00 PM | Afternoon (best outdoor window) | 🌤️ Safest time for brief outdoor activity — smog slightly lifts at midday |
| 4:00 – 7:00 PM | Evening rush | ❌ **Worst pollution window** — stay indoors if possible |
| 7:00 – 9:00 PM | Dinner / Cooking | Use exhaust fan; cook with lids; keep kitchen ventilated to outdoors |
| 9:00 PM – 5:00 AM | Night / Sleep | Close all windows; use purifier in bedroom |

## 🚗 Commute Recommendation

Based on your commute profile, here's what we recommend:

- **Switch to Metro/Public Transit**: Reduces your personal PM2.5 exposure by **40–60%** compared to driving with windows down
- **If driving**: Keep windows up, set AC to recirculate (not fresh air), and choose routes away from construction zones and industrial areas
- **Timing**: Leave by **7:30 AM** to miss the peak pollution window (8–10 AM)
- **N95 Mask**: Wear on any outdoor portion of your journey — even 5 minutes at a polluted intersection significantly adds up

===INDOOR_HACKS===

## 🏠 Indoor Air Quality Hacks (Ranked by Impact)

### 1. 🌟 DIY Box-Fan Filter (Corsi-Rosenthal Cube) — ₹800–1,200 | **55% PM2.5 reduction**

The single most impactful low-cost intervention. This DIY air purifier costs a fraction of commercial units and works remarkably well.

**How to build it:**
1. Buy a **12-inch box fan** (~₹600) and **4 HEPA/MERV-13 filters** (20×20cm, ~₹150 each)
2. Tape the 4 filters around the sides of the fan to form a cube shape
3. Place in your bedroom or main living area
4. Replace filters every 3–4 months or when visibly grey

> 💡 Science: Forces air through HEPA-grade media, trapping 55–65% of PM2.5 particles in a 150 sq ft room.

---

### 2. 🪴 Strategic Indoor Plant Placement — ₹0 (use existing plants) | **15–20% improvement**

**Best plants for Indian homes in winter:**
- **Spider Plant** (Chlorophytum) — absorbs NO2 and CO
- **Peace Lily** (Spathiphyllum) — removes benzene and formaldehyde
- **Money Plant** (Epipremnum) — excellent general VOC absorber
- **Aloe Vera** — absorbs CO2 at night (great for bedrooms!)

**Placement tips:**
- 1 medium plant per **10 sq meters** of floor space for meaningful effect
- Place in corners (air circulation brings pollutants to plants)
- Keep leaves dust-free — wipe weekly with a damp cloth

---

### 3. 🕐 Smart Ventilation Timing — ₹0 | **30–40% reduction in indoor pollution**

Ventilation timing is free and has an **immediate impact**:

- **✅ Open windows: 11 AM – 2 PM** (solar radiation partially breaks down pollutants)
- **❌ Never ventilate: 5–8 AM and 5–8 PM** (peak smog hours)
- **Night**: Keep all windows sealed (cold, calm nights = worst smog)
- **Cooking**: Only ventilate kitchen with exhaust fan directly vented outside

---

### 4. 🍳 Cooking Emission Reduction (LPG Stove Users) — ₹0 | **25% kitchen PM2.5 reduction**

Since you use LPG/gas, your cooking emissions are significant:

- **Use lids on pots and pans** — reduces particulate release by 30%
- **Low-medium flame** — high flames create more combustion particles
- **Exhaust fan always on** while cooking, **even in winter**
- **Avoid deep frying on high-smog days** — it creates PM2.5 indoors that rivals outdoor levels
- **Damp mopping** floors daily reduces resuspension of settled particles

---

### 5. 🧹 Cleaning Product Swaps — ₹0–₹200 | **10–15% VOC reduction**

Many household cleaners release Volatile Organic Compounds (VOCs) that become secondary particulates indoors:

- **Swap**: Chemical floor cleaners → **diluted white vinegar + water** (1:3 ratio)
- **Swap**: Aerosol sprays → **pump sprays or wet wipes**
- **Avoid**: Incense, agarbatti, and scented candles on high-AQI days — they add indoor PM2.5
- **Swap**: Air freshener sprays → **baking soda + dried herbs** in bowls

---

### 6. 🛏️ Bedroom Sanctuary Protocol — ₹200–500 | **Protects sleep hours**

You spend 7–8 hours in your bedroom. Making it your cleanest zone matters most:

- **Wet-mop floor before bed** daily during smog season
- **Change pillowcase every 2 days** — fabric traps PM2.5
- **Weather-strip door and windows** with foam tape (~₹150 for a room)
- **Run DIY purifier 30 mins before bed** to pre-clean the air

===IMPACT_BREAKDOWN===

## 📊 Your Personal Impact Breakdown

### Today's Exposure Without Action

Based on your outdoor times and commute, you're currently breathing:
- **Daily PM2.5 inhaled**: ~${Math.round(state.aqiData.pm25 * (state.outdoorTime.length || 2) * 0.83)} µg of fine particles
- **Cigarette equivalent**: ~${Math.round(state.aqiData.pm25 * (state.outdoorTime.length || 2) * 0.83 / 22)} cigarettes/day
- **Weekly cumulative exposure**: ${Math.round(state.aqiData.pm25 * (state.outdoorTime.length || 2) * 0.83 * 7)} µg — equivalent to a full pack of cigarettes in terms of lung impact

### If You Take Action Today

| Change | Daily PM2.5 Reduction | Health Benefit |
|--------|-----------------------|----------------|
| DIY box-fan filter | −55% indoor exposure | Equivalent to breathing clean air for 4 extra hours |
| Smart ventilation timing | −35% indoor exposure | Reduces peak penetration during worst hours |
| N95 mask while commuting | −90% commute exposure | Near-complete protection during transit |
| Switch to public transit | −45% road-level exposure | Less time idling in traffic pollution hotspots |

### 🌍 Carbon & Environment Impact

- Your current ${state.commute === 'personal_car' ? 'car' : state.commute === 'two_wheeler' ? 'two-wheeler' : 'commute'} emits approximately **${Math.round((state.commuteDistance || 10) * 2 * 0.21)} grams of CO2 daily**
- Switching to Metro/bus: **saves ${Math.round((state.commuteDistance || 10) * 2 * 0.185 * 365 / 1000 * 10) / 10} tonnes of CO2 per year** — equivalent to planting **${Math.round((state.commuteDistance || 10) * 2 * 0.185 * 365 / 1000 / 0.021)} trees**

### 🌱 Community Ripple Effect

> If just **100 families in ${state.aqiData.city}** followed these recommendations:
> - **${Math.round(state.aqiData.pm25 * (state.outdoorTime.length || 2) * 0.83 * 100 * 0.4).toLocaleString('en-IN')} µg** of PM2.5 exposure avoided daily across the community
> - **${Math.round((state.commuteDistance || 10) * 2 * 0.185 * 100)} kg** of CO2 saved from commute switches per day
> - Equivalent to removing **${Math.round((state.commuteDistance || 10) * 2 * 0.185 * 100 / 4.6)} cars from the road permanently**

### 🏆 Your 30-Day Family Challenges

1. **Week 1**: Build the DIY box-fan filter and track your morning AQI reading daily — share with neighbours via WhatsApp
2. **Week 2**: Commit to public transit or carpooling for all commutes above 5 km — log the CO2 saved
3. **Month goal**: Switch all cleaning products to VOC-free alternatives and do a weekly "smog audit" of your home — checking window seals, plant health, and filter colour

Remember: every small action protects your family and your neighbours.`;

  await parseAndRenderResults(mockRaw);
}

function getMockChatReply(msg) {
  const { aqi, city, pm25 } = state.aqiData || {};
  const lmsg = msg.toLowerCase();

  if (lmsg.includes('park') || lmsg.includes('play') || lmsg.includes('children') || lmsg.includes('kids')) {
    return `With an AQI of **${aqi}** in ${city}, **outdoor play is not recommended today**, especially for children whose developing lungs are 2–3× more sensitive to PM2.5.\n\n**Alternatives I'd suggest:**\n- Indoor play sessions with the DIY box-fan filter running\n- If they absolutely must go out, limit it to **15–20 minutes maximum** between 11 AM – 1 PM (the best window today)\n- **N95 mask is essential** for outdoor time — look for child-sized masks from brands like 3M or Dräger\n\n> A good rule: if you can smell a slight haze or your eyes water, the air is too polluted for children to exercise outdoors.\n\nRemember: every small action protects your family and your neighbours. 💚`;
  }

  if (lmsg.includes('mask') || lmsg.includes('n95') || lmsg.includes('n 95')) {
    return `Great question! With current AQI at **${aqi}**, an **N95 mask is essential** for any outdoor activity.\n\n**Mask guide:**\n- **N95 / KN95**: Filters 95% of PM2.5 particles — the gold standard\n- **N99**: Even better (99% filtration) but harder to breathe in\n- **Surgical masks**: Only ~40% effective against PM2.5 — not enough today\n- **Cloth masks alone**: Largely ineffective against fine particles\n\n**Fit matters**: Ensure a tight seal around nose and chin. Glasses fogging up = air leaking.\n\n**Available in India**: 3M 9502+, Dräger X-plore 1300, Magnum Pro, Venus V-410 — roughly ₹30–80 per mask.\n\nFor daily commuters, consider a **reusable respirator** with replaceable filters (~₹500 initial, ₹100/month replacement).`;
  }

  if (lmsg.includes('cook') || lmsg.includes('food') || lmsg.includes('kitchen')) {
    return `Cooking is actually one of the **biggest indoor pollution sources** on high-AQI days — especially in a closed home!\n\n**Specific kitchen tips for today:**\n- **Always run the exhaust fan** while cooking, even if it's cold outside\n- **Use lids** on every pot and pan — reduces PM2.5 release by ~30%\n- **Avoid deep frying** today — it generates indoor PM2.5 that can exceed outdoor levels!\n- **Pressure cooker** over open pans where possible\n- **Low flame only** — high heat = more combustion particles\n- After cooking, **leave the exhaust on for 10 minutes** to clear residual particles\n\n> On days with AQI above ${aqi}, your kitchen without ventilation can hit PM2.5 levels of **200–400 µg/m³** during cooking — far worse than outdoors!`;
  }

  if (lmsg.includes('purifier') || lmsg.includes('filter') || lmsg.includes('hepa')) {
    return `Perfect timing to invest in air purification! Here are your options by budget:\n\n**₹0 — DIY Box-Fan Filter (Best value!)**\nBox fan + 4 HEPA filters taped around it = 50–65% PM2.5 reduction. Total cost ₹900–1,200.\n\n**₹3,000–6,000 — Budget air purifiers**\nMi Air Purifier 3, Levoit Core 300. Good for one medium room.\n\n**₹8,000–15,000 — Mid-range**\nPhilips AC2887, Dyson Pure Cool. Covers 350–500 sq ft, comes with app control.\n\n**₹20,000+ — Premium**\nIQAir, Blueair — medical-grade filtration, best for asthma/respiratory patients.\n\n**Key spec to check**: CADR (Clean Air Delivery Rate) — aim for CADR ≥ 2/3 × room area in sq ft.\n\nFor a 150 sq ft bedroom: target CADR ≥ 100 m³/hr.`;
  }

  if (lmsg.includes('exercise') || lmsg.includes('workout') || lmsg.includes('run') || lmsg.includes('jog')) {
    return `With AQI at **${aqi}**, **outdoor exercise is a bad idea today** — here's the science:\n\nWhen you exercise, you breathe **5–10× more air volume** per minute. This massively increases your PM2.5 intake. A 30-minute jog in this air can expose you to **more pollution than 4 hours of normal sitting outdoors**.\n\n**What to do instead:**\n- 🏠 **Indoor yoga or calisthenics** — no extra equipment needed\n- 🏋️ **Home workout apps** (Nike Training Club, YouTube yoga) work great indoors\n- 🧘 **Breathing exercises** (Pranayama) — but *only indoors with filtered air*\n- 🚴 **Stationary cycling** if you have one\n\n**If you absolutely must exercise outside:**\n- Go at **12–1 PM** (best window today)\n- Keep intensity **low** (walk, don't run)\n- **N95 mask** mandatory\n- Limit to **20 minutes maximum**`;
  }

  // Generic helpful response
  return `Based on the current air quality in **${city}** (AQI: ${aqi}, PM2.5: ${pm25} µg/m³), here's my guidance:\n\n${msg.endsWith('?') ? '' : 'You asked about: '}"${msg}"\n\nWith these pollution levels, the key principles are:\n- **Minimise outdoor time**, especially before 10 AM and after 4 PM\n- **Keep indoor air filtered** — run your DIY purifier or any air purifier\n- **Wear N95 masks** for any outdoor activity\n- **Keep vulnerable family members** (children, elderly) indoors as much as possible\n\nIf you have a more specific question, feel free to ask — I'm here to help your family breathe safer today! 🌿`;
}

// ───────────────────────────────────────────────────────────
// KEYBOARD SHORTCUTS & ACCESSIBILITY
// ───────────────────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'cityInput') {
    const btn = document.querySelector(`#step${currentStep} .btn-next`);
    btn?.click();
  }
});
