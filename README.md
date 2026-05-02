# 🏥 MediDesk — Clinic & Patient Management System

> BCA Final Year Project | React.js + Tailwind CSS | 2026

A modern frontend web application simulating a smart clinic management system with appointment booking, doctor dashboards, digital prescriptions, and patient medical history.

---

## 📁 Folder Structure

```
medidesk/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Card.jsx            # Reusable card components
│   │   └── AppointmentCard.jsx # Appointment & queue cards
│   ├── data/
│   │   └── mockData.js         # All mock/hardcoded data
│   ├── pages/
│   │   ├── Landing.jsx         # Home page (/)
│   │   ├── Login.jsx           # Login page (/login)
│   │   ├── PatientDashboard.jsx # Patient view (/patient)
│   │   ├── DoctorDashboard.jsx  # Doctor view (/doctor)
│   │   ├── BookAppointment.jsx  # Booking page (/book)
│   │   ├── Prescription.jsx    # Prescription view (/prescription)
│   │   └── About.jsx           # About page (/about)
│   ├── App.jsx                 # Routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js 18+ installed
- npm 8+ installed

### Steps

```bash
# 1. Clone or download the project
cd medidesk

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open your browser at: **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🌐 How to Deploy on Vercel

### Method 1: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Run deploy from project folder
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: medidesk
# - In which directory is your code? ./
# - Want to override settings? N
```

### Method 2: Vercel Dashboard (Easiest)

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Framework Preset: **Vite** (auto-detected)
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**

Your site will be live at: `https://medidesk-yourname.vercel.app`

---

## 🔐 Demo Login Credentials

| Role    | Name              |
|---------|-------------------|
| Patient | Rahul Verma       |
| Doctor  | Dr. Priya Sharma  |

> No real credentials needed — just enter any name and select a role.

---

## 🧩 Pages & Features

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, features, how it works |
| Login | `/login` | Role-based login (Patient/Doctor) |
| Patient Dashboard | `/patient` | Appointments, medical history |
| Doctor Dashboard | `/doctor` | Patient queue, prescription form |
| Book Appointment | `/book` | Select doctor, date, time slot |
| Prescription | `/prescription` | Digital prescription viewer |
| About | `/about` | Project overview, problem/solution |

---

## 💾 Data Storage

All data is stored in the browser's `localStorage`:
- `medidesk_user` — current logged-in user
- `medidesk_appointments` — booked appointments
- `medidesk_rxs` — generated prescriptions

No backend or database required.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI library |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling |
| React Router 6 | Client-side routing |
| localStorage | Data persistence |

---

## 📌 Project Info

- **Course**: Bachelor of Computer Applications (BCA)
- **Year**: 2026
- **Type**: Frontend-only (no backend required)
- **Deployment**: Vercel-ready
