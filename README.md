# 🌿 Saaf Saans — Urban Air Quality Assistant

> **Saaf Saans** (Hindi: साफ साँस) means *Clean Breath*. A GenAI-powered assistant helping Indian families navigate severe winter smog and urban air pollution.

---

## 🚀 Quick Start

### Option 1 — Open directly (Demo Mode)
Just open `index.html` in any browser. **No server needed.** Works fully in demo mode with realistic mock AI responses.

```bash
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option 2 — Live Gemini AI Mode
1. Get a free API key from [Google AI Studio](https://aistudio.google.com)
2. Open `app.js` and replace line 10:
   ```javascript
   const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
   // ↓ Replace with:
   const GEMINI_API_KEY = 'AIzaSy...your_actual_key...';
   ```
3. Open `index.html` in a browser

### Option 3 — Local HTTP Server (recommended for geolocation)
```bash
# Python
python3 -m http.server 3000

# Then open: http://localhost:3000
```

---

## ✨ Features

### 🧭 Contextual Intake (3-Step Wizard)
- **Location** — City/neighbourhood + GPS auto-detect
- **Household Profile** — Vulnerable members (children, elderly, respiratory conditions, pregnant, pets)
- **Daily Routine** — Commute mode, distance, outdoor times, cooking fuel

### 📡 Real-Time AQI Data
- Simulated live AQI database for **35+ Indian cities**
- Covers winter smog belt: Delhi NCR, Lucknow, Kanpur, Kolkata + national coverage
- Key pollutants: **PM2.5, PM10, NO₂** with animated visual gauge
- Auto-categorised into India NAQI standards (Good → Severe)

### 🤖 AI-Powered Analysis (Gemini 2.0 Flash)
Three structured output tabs:

| Tab | Contents |
|-----|----------|
| 📋 Today's Plan | Current risk assessment + timed daily schedule + commute advice |
| 🏠 Indoor Hacks | 6 ranked DIY interventions — Corsi-Rosenthal cube, plants, ventilation timing |
| 📊 Your Impact | Personalised PM2.5 inhalation, CO₂ savings, cigarette equivalents, community impact |

### 💬 Conversational Follow-ups
Ask follow-up questions like:
- *"Can my kids go to the park today?"*
- *"How do I build a DIY air purifier?"*
- *"Should I still exercise outdoors?"*

### 📊 Impact Transparency
- **Cigarette equivalent** calculator for daily PM2.5 exposure
- **CO₂ savings** from commute mode switches
- **Community ripple effect** — impact of 100 families taking action
- **Animated metric cards** for quick visual scanning

---

## 🏗️ Architecture

```
saaf-saans/
├── index.html      # App shell, 3-step intake wizard
├── style.css       # Dark theme design system (CSS custom properties)
├── app.js          # App logic, Gemini API, AQI database, Markdown renderer
└── README.md       # This file
```

**Zero dependencies.** No npm, no build step, no frameworks — pure HTML/CSS/JS.

---

## 🌆 Supported Cities (AQI Database)

| Region | Cities |
|--------|--------|
| Delhi NCR | Delhi, Rohini, Noida, Gurgaon, Faridabad, Ghaziabad |
| UP | Lucknow, Kanpur, Agra, Varanasi |
| Punjab / Haryana | Amritsar, Ludhiana, Jalandhar, Chandigarh |
| Rajasthan | Jaipur, Jodhpur |
| West | Mumbai, Pune, Ahmedabad, Surat, Nagpur |
| South | Bengaluru, Hyderabad, Chennai, Kochi, Coimbatore |
| East | Kolkata, Bhubaneswar |
| Central | Bhopal, Indore, Raipur |
| Hills | Shimla, Dehradun |

> **Any city not in the list** gets an AI-plausible simulated AQI based on seasonal patterns.

---

## 🩺 Health Science Used

| Metric | Source / Standard |
|--------|--------------------|
| PM2.5 safe limit | 60 µg/m³ 24-hr (India NAQI) |
| Cigarette equivalent | 1 cigarette ≈ 22 µg/m³ PM2.5 inhaled (BMJ research) |
| Breathing volume | ~0.83 m³/hr at rest |
| Car CO₂ | 210 g/km (Indian average petrol car) |
| Box-fan filter efficacy | 55–65% PM2.5 reduction (Corsi-Rosenthal cube studies) |

---

## 🛠️ Customisation

### Add a new city to the AQI database
In `app.js`, add an entry to `AQI_DATABASE`:
```javascript
'citykey': { aqi: 285, pm25: 148, pm10: 240, no2: 68, city: 'Display Name, State' },
```

### Swap to a real AQI API
Replace the `lookupAqi()` function with a call to:
- [CPCB AQI API](https://app.cpcbccr.com/ccr/#/caaqm-dashboard-all/caaqm-landing/data)
- [IQAir API](https://www.iqair.com/commercial-air-quality-monitors/api)
- [OpenWeather Air Pollution API](https://openweathermap.org/api/air-pollution)

### Change the AI model
In `app.js`, line 11:
```javascript
const GEMINI_MODEL = 'gemini-2.0-flash';       // fast, free tier
// const GEMINI_MODEL = 'gemini-1.5-pro';      // more capable, slower
```

---

## 🌍 Roadmap

- [ ] Real CPCB / IQAir API integration
- [ ] Push notifications for AQI alerts
- [ ] Weekly exposure trend chart
- [ ] PWA offline support
- [ ] Multi-language support (Hindi, Punjabi, Tamil)
- [ ] Shareable family report card
- [ ] WhatsApp integration for daily AQI alerts

---

## 📄 License

MIT — Build on it, share it, make your community breathe cleaner. 🌱

---

*Powered by [Gemini AI](https://gemini.google.com) · AQI data simulated for demo · Not a substitute for medical advice*
