# 📡 Survival OS

**Survival OS** is an advanced, offline-first survival utility designed for emergency situations where internet and cellular networks are compromised. Built for high-stakes survival, it leverages local logic engines and satellite-themed geolocation to provide critical intelligence in the palm of your hand.

## 🚀 Hackathon Build v3.0

This project was developed for a high-stakes hackathon, focusing on **NavIC Satellite Integration** and **Offline AI Intelligence**.

### 🛠 Core Features

- **📡 Satellite Uplink:** Real-time geolocation tracking using NavIC-themed browser APIs. It automatically identifies the nearest emergency help-site (NDRF hubs, bunkers, medical posts) and provides a live compass bearing and distance for navigation.
- **🧠 Tactical Intel (Offline AI):** A rule-based local intelligence engine that provides immediate, step-by-step survival guidance for medical emergencies, fire-building, water purification, and more—all without any internet or API calls.
- **🌍 Territory Scan:** A visual biome selection grid (Jungle, Desert, Arctic, Urban, etc.) that calibrates the OS with environment-specific survival protocols and dangers.
- **📢 Signal Center:** Pre-cached disaster awareness feeds and emergency protocols for India-specific zones, including Earthquake, Cyclone, and War-time (Buster Call) scenarios.
- **📦 Resource Workshop:** An asset-matching engine where users input available resources to generate viable survival crafting plans.

## 📱 Progressive Web App (PWA)

Survival OS is designed to be installed as a native app on Android and iOS directly from the browser. 
- **100% Offline Capability:** Once installed, the entire knowledge base and logic engine are available without a data connection.
- **Low Footprint:** High performance on legacy devices.

## 🛠 Tech Stack

- **Frontend:** React + Vite
- **Localization:** Leaflet.js + Browser Geolocation API
- **Offline Engine:** Custom JavaScript Rule Engine (No APIs)
- **Styling:** Vanilla CSS (Modern Glassmorphism / Tactical UI)
- **Deployment:** PWA with `vite-plugin-pwa`

## 🏁 Getting Started

1. **Clone the repo:**
   ```bash
   git clone https://github.com/yourusername/survival-os.git
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run in development:**
   ```bash
   npm run dev
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```

## 🛡 Disclaimer

This application is a conceptual prototype for a hackathon. In a real emergency, always follow the directions of local authorities and emergency services.

---
**Navigate. Survive. Prevail.** 🏴‍☠️📡🛠️
