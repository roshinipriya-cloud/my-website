# 3D Developer Portfolio & Admin Studio

A complete, production-grade 3D developer portfolio website for **Elecombadu Roshinipriya** featuring interactive Three.js graphics, dark/light theme switching, full responsiveness, zero external image dependencies, and an authenticated Admin Studio for live content management.

---

## 🌟 Features & Highlights

- **Interactive 3D Graphics**:
  - Central wireframe torus knot geometry enclosed by a geodesic icosahedron cage with surrounding orbital polyhedra built with Three.js.
  - Interactive mouse tilt, parallax, and scroll-linked rotation.
  - Full support for `prefers-reduced-motion` settings.
- **Strict Zero-Image Design**:
  - Modern glassmorphism, bold typography, and dynamic 3D rendering in place of headshots, stock photography, or AI avatars.
- **Theme Support**:
  - Sleek Dark Theme matching the reference aesthetic with glowing cyan/mint accents.
  - Polished Light Theme with responsive 3D geometry color adaptation.
- **Navigation & Sections**:
  - **Home**: Hero typography with interactive 3D scene and dual CTAs.
  - **About Me**: Professional summary, core strengths, and contact channels.
  - **Education**: Timeline with degrees, institutions, years, and CGPA scores.
  - **Technical Skills**: Animated skill cards grouped by category.
  - **Projects**: Feature cards with focus tags and GitHub links (`Book-a-Doctor`, `Competitive Price Scraper`).
  - **Internship & Experience**: SmartBridge MERN stack internship details and contributions.
  - **Certifications & Achievements**: Hackathon awards and technology credentials.
  - **Contact**: Direct communication links and interactive message submission form.
- **Authenticated Admin Studio ("Edit Portfolio")**:
  - Separate owner login modal accessed via the floating action button.
  - **Security**:
    - Passwords hashed with `bcrypt` (cost factor 12) — never stored in plain text.
    - Rate limiting and brute-force protection: locks out login for 15 minutes after 5 failed attempts with countdown timer.
    - Expiring JWT tokens with token revocation on logout.
    - Server-side mutation protection on all update endpoints.
    - In-app password change option.
  - **Content Management**:
    - Add, edit, or delete personal info, skills, projects, education, experience, achievements, and strengths.
    - Real-time **Live Preview** toggle to inspect changes on the page before saving.
    - Save to persistent database, Cancel, or Reset to default.
    - One-click **JSON Backup Export & Import**.

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- Node.js (v18 or higher recommended; v20.18+ tested)
- npm or pnpm

### 1. Installation
Install server and client dependencies:
```bash
# In server directory
cd server
npm install

# In client directory
cd ../client
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` in the root and server folders:
```bash
cp .env.example server/.env
```
Default credentials configured:
- **Username**: `roshinipriya`
- **Password**: `Roshini@2026`

### 3. Running in Development
To run both backend API (port 5000) and Vite frontend (port 3000) concurrently:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Running in Production
Build the optimized client and start the production server:
```bash
npm run build
npm start
```
Open [http://localhost:5000](http://localhost:5000) in your browser.

### 5. Running the Automated Test Suite
To run the automated verification test suite verifying all 26 security, authentication, and CRUD checks:
```bash
node test-runner.js
```

---

## 🔒 Owner Admin Credentials & Security

| Field | Default Value | Notes |
|---|---|---|
| **Username** | `roshinipriya` | Configurable in `.env` |
| **Password** | `Roshini@2026` | Hashed with bcrypt upon first initialization |
| **Lockout Policy** | 5 failed attempts = 15m lockout | Protects against brute-force attacks |
| **Session Lifetime** | 2 hours | Configurable via `JWT_EXPIRES_IN` |

To change your password:
1. Click the **Edit portfolio** button at the bottom-right.
2. Sign in with your owner credentials.
3. Click the **Password** button in the header bar of the Admin Studio.
4. Enter current password and new password, then click **Update**.

---

## 🌐 Deployment Instructions

### Option A: Render / Railway / Heroku (Full-Stack Unified)
1. Push your repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) or [Railway](https://railway.app).
3. Set:
   - **Build Command**: `cd client && npm install && npm run build && cd ../server && npm install`
   - **Start Command**: `cd server && node server.js`
4. Set Environment Variables:
   - `NODE_ENV`: `production`
   - `JWT_SECRET`: (Generate a secure random string)
   - `ADMIN_USERNAME`: `roshinipriya`
   - `ADMIN_PASSWORD`: (Your desired strong password)
   - `PORT`: `5000` (or leave default for cloud provider)

### Option B: Frontend on Vercel / Netlify + Backend on Render / Railway
1. **Frontend**:
   - Link the `client` directory to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
   - Set Build Command: `npm run build`
   - Set Output Directory: `dist`
   - Set environment variable `VITE_API_BASE_URL` pointing to your hosted backend URL.
2. **Backend**:
   - Host `server` on Render, Railway, or AWS EC2.

---

## 📁 Project Structure

```
Mywebsite/
├── dev-runner.js             # Starts server and client concurrently
├── test-runner.js            # Automated integration test runner
├── test-suite.js             # 26 automated verification tests
├── package.json              # Root project scripts
├── .env.example              # Environment variable template
├── README.md                 # Setup & documentation
├── server/
│   ├── server.js             # Express API server & static file serving
│   ├── auth.js               # Bcrypt hashing, JWT, rate-limiting & lockout
│   ├── portfolioData.js      # Seed portfolio data
│   └── data/                 # File-persisted database
│       ├── admin.json        # Hashed admin credentials
│       ├── portfolio.json    # Live portfolio content
│       └── messages.json     # Contact form messages
└── client/
    ├── index.html            # HTML entry point with custom SVG favicon
    ├── vite.config.js        # Vite build configuration with chunking
    └── src/
        ├── main.jsx          # React DOM root
        ├── App.jsx           # Main application structure
        ├── index.css         # Glassmorphism, animations, responsive design
        ├── defaultData.js    # Client-side fallback seed data
        ├── context/
        │   ├── ThemeContext.jsx      # Light/Dark mode state
        │   └── PortfolioContext.jsx  # Content, live preview & auth state
        └── components/
            ├── Navbar.jsx            # Responsive nav with scroll spy & theme toggle
            ├── HeroSection.jsx       # Hero typography & CTA buttons
            ├── Hero3D.jsx            # Three.js 3D wireframe knot & floating polyhedra
            ├── AboutSection.jsx      # Profile, strengths & contact chips
            ├── EducationSection.jsx  # Academic timeline & grades
            ├── SkillsSection.jsx     # Animated technical skill cards
            ├── ProjectsSection.jsx   # Project cards & GitHub links
            ├── ExperienceSection.jsx # SmartBridge internship details
            ├── AchievementsSection.jsx # Hackathons & certifications
            ├── ContactSection.jsx    # Contact channels & interactive form
            ├── Footer.jsx            # Footer & back-to-top button
            └── AdminModal.jsx        # Authenticated Admin Studio & Editor
```

---

## 👤 Author Details

- **Name**: Elecombadu Roshinipriya
- **Role**: Computer Science undergraduate and MERN full stack intern
- **Email**: roshinipriyaelecombadu@gmail.com
- **Mobile**: 9032260657
- **LinkedIn**: [roshinipriya-elecombadu-134443332](https://www.linkedin.com/in/roshinipriya-elecombadu-134443332)
- **GitHub**: [roshinipriya-cloud](https://github.com/roshinipriya-cloud)
