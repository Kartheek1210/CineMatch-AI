# 🎬 CineMatch — AI-Powered Movie Recommendation Platform

<div align="center">

![CineMatch Banner](frontend/src/assets/login_bg.png)

**A full-stack, production-grade movie recommendation web app powered by Collaborative Filtering and Content-Based ML algorithms.**

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Live Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## 🎯 Objective

CineMatch is a **deploy-ready, full-stack AI movie recommendation platform** that demonstrates two core machine-learning recommendation paradigms:

| Algorithm | How it works |
|-----------|-------------|
| **Collaborative Filtering** | Compares your ratings against 50 simulated user profiles, finds nearest neighbours via cosine similarity, and predicts scores for unrated films |
| **Content-Based Filtering** | Uses TF-IDF on genres, keywords, and overviews plus cosine similarity to surface films that are stylistically similar to your highest-rated title |

The entire platform is wrapped in a **premium dark-cinema UI** (inspired by Netflix / Letterboxd) with glassmorphism, smooth animations, dynamic TMDB poster fetching, and a fully working admin dashboard.

---

## ✨ Features

### 🤖 AI & Recommendations
- **Collaborative Filtering** — user–user matrix with cosine similarity across 50 simulated profiles
- **Content-Based Filtering** — TF-IDF genre + keyword + overview vectors
- **Live re-ranking** — recommendations refresh instantly every time you rate a film
- **AI Diagnostics Lab** — visualise similarity matrices, rating distributions, and model confidence

### 🎥 Cinematic Discovery
- **Hero Section** — full-width cinematic backdrop + floating movie poster with parallax
- **Netflix-style scrollable rows** — AI Personalised + "More Like X" carousels
- **Movie Grid** — paginated catalog (12/page) with genre filtering and sort by popularity / rating / date
- **Live Search** with auto-complete dropdown showing posters, year, genres, and score
- **Dynamic TMDB poster fetching** — real movie artwork via the TMDB search API

### 🎟️ Cinema Booking
- Seat-map booking flow with tier selection (Standard / Premium / VIP)
- Digital ticket generation with QR code-style layout

### 📊 Ratings & Profile
- Star-rating system (1–5 stars) per movie with persistent storage
- **Ratings Matrix page** — grid view of every rated film with removal controls
- **Profile page** — taste analytics, rating histogram, top genres doughnut

### 🛡️ Admin Dashboard
- Full catalog management view
- Simulated user matrix inspector
- Model health stats

### 🎨 UI / UX
- True-black dark theme (`#050709`) with purple/cyan brand gradients
- Glassmorphic panels with `backdrop-filter` blur
- Hover lift + glow on every movie card
- Color-coded score badges (🟢 ≥8 · 🟡 ≥7 · ⚪ ≥6)
- Smooth skeleton loaders during data fetches
- Fully responsive from 320 px to 4K desktop

---

## 🗂️ Project Structure

```
movie-recommender/
├── backend/                        # FastAPI Python backend
│   ├── main.py                     # API entry point & all route handlers
│   ├── recommender.py              # Collaborative + Content-Based ML engine
│   ├── requirements.txt            # Python dependencies
│   └── database/
│       ├── movies.csv              # 250-title curated movie catalog
│       ├── ratings.json            # Persisted user ratings (auto-created)
│       └── simulated_users.json    # 50 synthetic user profiles for CF
│
└── frontend/                       # React + Vite frontend
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx                # React entry point
        ├── App.jsx                 # Root component + navbar + routing
        ├── index.css               # Global design tokens & utilities
        ├── assets/
        │   └── login_bg.png        # Login page background
        ├── components/
        │   ├── LoginPage.jsx       # Glassmorphic login with admin auth
        │   ├── Dashboard.jsx       # Main discover page
        │   ├── HeroSection.jsx     # Cinematic hero feature banner
        │   ├── SearchBar.jsx       # Live search + genre filter chips
        │   ├── MovieCard.jsx       # Netflix-style poster card
        │   ├── MovieImage.jsx      # Dynamic TMDB image loader
        │   ├── MovieDetailModal.jsx # Full-screen movie detail & rating modal
        │   ├── RecommendationRow.jsx # Horizontal scrollable AI rec row
        │   ├── TrendingPage.jsx    # Box office & trending analytics
        │   ├── RatingsMatrixPage.jsx # User ratings grid
        │   ├── AiDiagnosticsPage.jsx # ML explainability dashboard
        │   ├── CinemaBookingPage.jsx # Seat-map ticket booking flow
        │   ├── ProfilePage.jsx     # User taste analytics
        │   └── AdminDashboard.jsx  # Admin catalog management
        └── utils/
            ├── useMovieImage.js    # Custom hook: TMDB API image fetcher
            └── movieAssets.js      # Fallback Unsplash image pool
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite 5, Vanilla CSS (Glassmorphism) |
| **UI Icons** | Lucide React |
| **Backend** | FastAPI (Python 3.10+) |
| **ML / Data** | scikit-learn (TF-IDF, cosine similarity), pandas, numpy |
| **Persistence** | JSON file-based ratings store |
| **Images** | TMDB Search API (dynamic) + Unsplash fallback pool |
| **Fonts** | Google Fonts — Outfit (headings), Inter (body) |

---

## 🚀 Setup & Run Locally

### Prerequisites
- **Python 3.10+** ([download](https://python.org/downloads))
- **Node.js 18+** ([download](https://nodejs.org))
- **Git**

### 1 · Clone the Repository

```bash
git clone https://github.com/Kartheek1210/CineMatch-AI.git
cd CineMatch-AI
```

### 2 · Backend Setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```

> The API will be live at **http://localhost:8000**  
> Interactive API docs at **http://localhost:8000/docs**

### 3 · Frontend Setup

Open a **new terminal tab**:

```bash
cd frontend

# Install Node dependencies
npm install

# Start the Vite dev server
npm run dev
```

> The app will open at **http://localhost:3001** (or whichever port Vite selects)

### 4 · Login

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

---

## 📸 Screenshots

| Page | Preview |
|------|---------|
| **Login** | Glassmorphic card over cinematic backdrop |
| **Discover (Hero)** | Movie poster + metadata + AI recommendation rows |
| **Movie Detail** | Full-screen modal with rating, cast info, similar movies |
| **AI Lab** | Similarity matrices, rating histograms, model stats |
| **Booking** | Interactive seat map + digital ticket generation |
| **Ratings Grid** | All rated films in a structured grid |

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/movies` | Paginated catalog with genre/sort filters |
| `GET` | `/api/movies/{id}` | Single movie details |
| `GET` | `/api/search?q=` | Live search autocomplete |
| `GET` | `/api/genres` | All available genres |
| `GET` | `/api/ratings` | Current user ratings |
| `POST` | `/api/ratings/{title}` | Rate a movie (body: `{"rating": 4}`) |
| `DELETE` | `/api/ratings/{title}` | Remove a rating |
| `POST` | `/api/ratings/clear` | Clear all ratings |
| `GET` | `/api/recommend/collab` | Collaborative filtering recommendations |
| `GET` | `/api/recommend/content?title=` | Content-based recommendations |
| `GET` | `/api/trending` | Trending & box office data |
| `GET` | `/api/diagnostics` | ML model diagnostics & stats |

---

## 🧠 How the ML Works

### Collaborative Filtering
1. Load 50 simulated user rating profiles + the live user's ratings
2. Build a **user × movie rating matrix** (NaN for unrated)
3. Fill NaN with each user's mean rating
4. Compute **cosine similarity** between the live user and all 50 profiles
5. Select top-*k* neighbours, compute weighted average predicted ratings
6. Return top-10 unrated films sorted by predicted score

### Content-Based Filtering
1. Identify the user's **highest-rated movie**
2. Build a **TF-IDF matrix** over each film's `genres + keywords + overview`
3. Compute **cosine similarity** between the target film and all others
4. Return the top-10 most similar unrated films

---

## 🤝 Contributing

Pull requests are welcome! For major changes please open an issue first.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

Made with ❤️ and 🎬 — **CineMatch AI Movie Recommendation Platform**

</div>
