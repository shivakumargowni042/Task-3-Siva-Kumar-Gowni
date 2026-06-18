# SkillSync — AI Career Intelligence

> **Find your career path using AI-powered skill matching.**

---

## 📌 Project Overview

SkillSync is a browser-based career intelligence tool that maps a user's skills to real job roles using **TF-IDF vectorization** and **Cosine Similarity** — the same mathematical techniques used in professional search engines and recommendation systems.

Users enter the skills they know, select their experience level, and the system ranks the most suitable career paths with a match percentage, skill gap analysis, and curated learning resources.

---

## 🎯 Features

| Feature | Description |
|---|---|
| **Particle Intro Animation** | Canvas-based particle system that converges into the SkillSync logo on load |
| **Landing Page** | Full marketing page with hero section, stats, how-it-works steps, and about section |
| **Auth System** | Sign Up / Sign In with localStorage (no backend needed) |
| **Skill Autocomplete** | Real-time skill suggestions from a database of 200+ tech skills |
| **Experience Level Selector** | Fresher / Mid-level / Senior toggle |
| **Career Goal Input** | Optional text field for personal context |
| **TF-IDF + Cosine Similarity Engine** | Scores user's skills against 8 job roles mathematically |
| **Ranked Result Cards** | Top matches with % score, matched skills, and skill gaps |
| **Skills Gap Bar Chart** | Visual comparison of how close the user is to each role |
| **Job Market Insights** | Trending skills panel + direct learning resource links |
| **Scroll Reveal Animations** | IntersectionObserver-based reveal on all sections |
| **Responsive Ticker** | Auto-scrolling skill ticker on the hero section |

---

## 🧠 How the Algorithm Works

### Step 1 — TF-IDF Vectorization
Each user's skill list and each job role's required skill list are converted into **TF-IDF weighted vectors**.

- **TF (Term Frequency):** `1 / total_skills_in_document`
- **IDF (Inverse Document Frequency):** `log((N + 1) / (df + 1)) + 1`  
  where N = number of roles, df = roles containing that skill

Rare skills carry **more weight** than common ones — just like real search engines.

### Step 2 — Cosine Similarity
The user's TF-IDF vector is compared against each role's vector using:

```
similarity = (A · B) / (|A| × |B|)
```

This measures the **angle** between vectors — the closer to 1.0, the better the match.

### Step 3 — Ranking
All 8 roles are scored and sorted in descending order. The top N (user-configurable from 1–8) are displayed with their match percentage.

---

## 📂 Project Structure

```
SkillSync/
│
├── index.html             # Full HTML — landing, login, and app screens
├── favicon.svg            # SVG favicon
├── package.json           # Dependencies (puppeteer-core for screenshots)
├── README.md              # This file
│
├── src/
│   ├── styles.css         # All styling (1320 lines) with CSS variables & animations
│   └── app.js             # All JavaScript logic (803 lines)
│
├── scripts/
│   └── take-screenshots.js  # Puppeteer script to auto-capture screenshots
│
└── screenshots/           # Project screenshots
    └── (10 screenshot files)
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Structure** | HTML5 (semantic) |
| **Styling** | CSS3 — custom properties, flexbox, grid, animations |
| **Logic** | Vanilla JavaScript |
| **Algorithm** | TF-IDF + Cosine Similarity (pure JS implementation) |
| **Fonts** | Google Fonts — Inter, Space Grotesk |
| **Storage** | localStorage (no backend / no server required) |
| **Animation** | Canvas API (particle system), CSS transitions, IntersectionObserver |

---

## 🚀 How to Run

1. Download or unzip the project folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. No server, no npm install, no dependencies — it runs entirely in the browser

---

## 🗂️ Job Roles in the Database

| Role | Market Demand |
|---|---|
| Data Scientist | 🔥 High |
| DevOps Engineer | 🔥 High |
| Backend Developer | 🔥 High |
| ML Engineer | 🔥 High |
| Cybersecurity Analyst | 🔥 High |
| Data Engineer | 🔥 High |
| Cloud Architect | Moderate |
| Frontend Developer | Moderate |

---

## 👤 User Flow

```
[Intro Animation]
       ↓
[Landing Page] → [Get Started]
       ↓
[Login / Sign Up]
       ↓
[App Dashboard]
   ├── Add Skills (autocomplete)
   ├── Select Experience Level
   ├── Set Career Goal (optional)
   ├── Choose # of results (1–8)
   └── Click "Find My Match"
          ↓
   [Ranked Result Cards]
   [Skills Gap Bar Chart]
   [Market Insights + Learn Links]
```

---

## 📸 Screenshots

See the `/screenshots` folder for project screenshots.

---

## 👨‍💻 Built By

**DecodeLabs** — 2026  
Built with: Python concepts · TF-IDF · Cosine Similarity · Vanilla JS
