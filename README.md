# 🏙️ Civic Saarthi

> Empowering communities through civic participation.

Civic Saarthi is a React-based civic issue reporting platform that lets citizens report local problems (potholes, broken streetlights, garbage, etc.), track complaint status in real time, view issue hotspots on an interactive map, and earn Eco Points for civic engagement.

---

## ✨ Features

- **🔐 Auth** — Signup/login flow with session persistence via `localStorage`, using a lightweight JWT-style token
- **📝 Issue Reporting** — Browse civic issue categories, select one, and submit a complaint with description, location, and image
- **🆔 Auto-Generated Complaint IDs** — Each complaint gets a unique, city-coded tracking ID (e.g. `CS-DEL-2026-000001`)
- **📊 Citizen Dashboard** — Personal view of submitted complaints and progress
- **🔍 Track Complaint** — Look up and follow the status/progress of any complaint
- **🗺️ Heatmap** — Interactive Leaflet map (via `react-leaflet`) visualizing complaint density across locations
- **🤖 AI Suggestion Modal** — Surfaces an AI-style resolution/suggestion for a submitted issue
- **🌱 Eco Points** — Users earn points for reporting and resolving civic issues, encouraging continued participation
- **⏳ Pending Tasks View** — Track all open/in-progress complaints in one place

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Maps | Leaflet + react-leaflet |
| Icons | lucide-react |
| Auth & Persistence | React Context API + `localStorage` (no backend server — data is client-side/mocked) |
| Linting | ESLint |

> This is currently a **frontend-only** app — auth and complaint data live in `localStorage` and component state rather than a real backend/database. It's structured so a backend (Node/Express, Django, Firebase, etc.) can be swapped in later.

---

## 📂 Project Structure

```
civic-saarthii/
├── public/
│   └── civic-icon.svg
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── AISuggestionModal.jsx
│   │   ├── AuthorityHeatmap.jsx
│   │   ├── CitizenDashboard.jsx
│   │   ├── CivicIssues.jsx
│   │   ├── CivicSmart.jsx
│   │   ├── header.jsx
│   │   ├── home.jsx
│   │   ├── IssueIntro.jsx
│   │   ├── MapHeatmap.jsx
│   │   ├── PendingTasks.jsx
│   │   ├── ReportModal.jsx
│   │   └── TrackComplaint.jsx
│   ├── context/
│   │   └── AuthContext.jsx      # signup/login/logout, Eco Points, profile updates
│   ├── data/
│   │   └── civicIssuesData.js   # static list of civic issue categories
│   ├── utils/
│   │   └── complaintUtils.js    # complaint ID generation, AI resolution helper
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/jagritiuppal158/civic-saarthii.git
cd civic-saarthii

# Install dependencies
npm install

# Run the development server
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

---

## 🧭 Roadmap

- [ ] Real backend + database (replace `localStorage`-based auth/complaints)
- [ ] Authority-side admin panel for managing and resolving complaints
- [ ] Live deployment
- [ ] Push/email notifications on status updates
- [ ] Persist Eco Points and leaderboards server-side

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---
