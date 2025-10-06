# Arogya AI

![doctor](doctor.gif)

## 🚀 Overview
Arogya AI is an AI-powered health assistant web application that provides instant pre-diagnosis insights based on user symptoms. Users can share symptoms via photos, voice, or text, and connect with local healthcare providers. The platform is designed to simplify health assessments and empower users with actionable information, while maintaining privacy and security.

---

## 🩺 Key Features
- **AI-Powered Pre-Diagnosis:** Get instant health insights using advanced AI models.
- **Multi-Modal Input:** Submit symptoms via photos, voice recordings, or text.
- **Assessment Dashboard:** Track your health assessments, view completed and in-progress reports.
- **Nearby Doctors:** Find and connect with local healthcare providers.
- **PDF Export:** Download your assessment results for sharing or record-keeping.
- **Medical Disclaimer:** Informational only; always consult qualified professionals for medical advice.
- **Privacy & Consent:** User data is processed securely, with clear consent dialogs.

---

## 🛠️ Tech Stack
- **Frontend:** React, Vite, TailwindCSS, Framer Motion
- **Routing:** React Router
- **Charts:** Recharts
- **Icons:** Lucide React
- **Authentication:** Firebase

---

## 📦 Project Structure
```
Arogya-Ai/
├── src/
│   ├── components/
│   │   ├── assessment/        # Photo, Voice, Image Quality
│   │   ├── results/           # NearbyDoctors, PDFExport, ResultsChart
│   │   └── ui/                # UI elements (Button, Card, etc.)
│   ├── context/               # AuthContext
│   ├── entities/              # Assessment, ClinicalFeedback, User
│   ├── integrations/          # Core.js
│   ├── pages/                 # Home, Login, NewAssessment, Results, etc.
│   ├── firebase.js            # Firebase config
│   ├── main.jsx, App.jsx      # App entry
│   └── utils.js               # Utility functions
├── public/
│   └── doctor.gif             # Hero illustration
├── .env                       # Environment variables
├── .gitignore                 # Ignore sensitive files
├── package.json               # Project metadata
├── tailwind.config.js         # TailwindCSS config
├── vite.config.js             # Vite config
└── README.md                  # Project documentation
```

---

## ⚡ Getting Started

### 1. **Clone the Repository**
```bash
git clone https://github.com/Adityism/Arogya-Ai.git
cd Arogya-Ai
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Setup Environment Variables**
Create a `.env` file in the root directory and add your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. **Run the Development Server**
```bash
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173) to view the app.

---

## 🛡️ Security & Privacy
- **No API keys or secrets are committed to the repository.**
- Sensitive files like `.env` and `firebase.js` are excluded via `.gitignore`.
- All user data is processed securely and with explicit consent.

---

## 🤝 Contributing
Pull requests and suggestions are welcome! Please open an issue to discuss changes or improvements.

---

## 📄 License
This project is licensed under the MIT License.

---

## ✨ Credits
Developed by Adityism. Powered by open-source technologies and the healthcare community.
