# 🌸 Matri Suraksha (मातृ सुरक्षा) — Maternal Emergency Care & Triage App

**AI SDG Global Hackathon 2026 Submission** | *Targeting SDG 3: Good Health & Well-being (Target 3.1: Reduce Maternal Mortality)*

Matri Suraksha is an offline-first, multi-lingual maternal health triage and emergency dispatch web & mobile application designed for ASHA (Accredited Social Health Activist) workers and healthcare providers in low-resource rural environments.

---

## ✨ Features

- 🏥 **Offline-First Patient Triage:** Performs real-time risk assessment (High / Moderate / Low Risk) based on maternal clinical vitals (BP, Hemoglobin, Gestational Age, Symptoms) without requiring an active internet connection.
- 🗣️ **Multi-Lingual Voice Guidance (STT & TTS):** Integrated Speech-to-Text (Voice Symptom Input) and Text-to-Speech (Voice Guidance) in **English**, **Hindi (हिन्दी)**, **Marathi (मराठी)**, and **Telugu (తెలుగు)** with automatic audio feedback chimes & regional voice fallbacks.
- 🚑 **108 Emergency Transport Dispatch:** Quick one-tap referral dispatch with estimated arrival times (ETA) and direct hotline connectivity to Primary Health Center (PHC) Medical Officers.
- 🩺 **Maternal First-Aid Protocols:** Interactive clinical step-by-step guidance for high-risk obstetric emergencies (Eclampsia, Postpartum Hemorrhage, Severe Anemia, Obstructed Labor).
- 💾 **Local On-Device Storage:** Automatically persists patient records locally and syncs with central health databases when connectivity is restored.

---

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Custom CSS (Modern Glassmorphism & Micro-animations)
- **Icons:** Lucide React
- **Voice Engine:** Web Speech API (`SpeechRecognition` & `SpeechSynthesis`) + Web Audio API Synthesis Fallbacks
- **Mobile Sub-Project:** Flutter (Dart) in `flutter_app/`

---

## 🚀 Getting Started / How to Run

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your machine.

### Installation & Execution Steps

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/your-username/matri-suraksha-app.git
   cd matri-suraksha-app
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Navigate to `http://localhost:3000` (or `http://localhost:5173`) in Google Chrome or Microsoft Edge.

---

## 📱 Running the Flutter Mobile App (Optional)

If you have the [Flutter SDK](https://flutter.dev) installed:

```bash
cd flutter_app
flutter pub get
flutter run -d chrome  # or flutter run -d edge / windows
```

---

## 📄 License

MIT License — free to use and extend for global public health initiatives.
