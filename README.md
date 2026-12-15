# PhysioCare Rehabilitation Center

A responsive frontend web application for **PhysioCare Rehabilitation Center**, built with **React**, **Vite**, **React Router DOM**, **Lucide React**, and custom **CSS3**.

## Live Deployment

- **Website**: https://modern-physiotherapy-rehabilitation.vercel.app/
- **Appointment Form**: https://modern-physiotherapy-rehabilitation.vercel.app/contact#appointment-form

## Overview

The application presents a three-page clinic website focused on physiotherapy services, clinical care philosophy, team profiles, facility highlights, and patient appointment enquiries.

### Pages

- **Home (`/`)**
  - Sticky responsive navigation bar with mobile menu drawer
  - Hero section with primary/secondary calls to action and clinic highlights
  - Clinic overview linking to the About Us page
  - Six core services & treatments with interactive detail modals and enquiry deep-linking
  - Six-step treatment methodology overview
  - Clinician team cards and patient feedback carousel
  - Facilities showcase and appointment call-to-action banner
- **About Us (`/about`)**
  - Clinic story, mission and vision cards, and expertise pillars
  - Detailed breakdown of services, treatment methods, clinician profiles, and patient care standards
- **Contact Us (`/contact`)**
  - Clinic address, phone, email, and working hours
  - Client-side validated appointment enquiry form with `?service=` query pre-selection, error states, and email draft handoff
  - Clinic location preview with directions link and social links

## Tech Stack

- React 19
- Vite 6
- React Router DOM 7
- Lucide React
- Custom CSS3 with CSS custom properties

## Folder Structure

```text
physiocare-center/
├── public/
│   ├── _redirects
│   └── favicon.svg
├── src/
│   ├── assets/images/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started

### Run in VS Code Terminal

1. Open the project in VS Code (`File > Open Folder...` and select `physiocare-center`).
2. Open the integrated terminal with ``Ctrl + ` `` (or `Terminal > New Terminal`).
3. Run:

```powershell
npm install
npm run dev
```

If you opened the parent `Event Management` folder in VS Code instead, enter the project folder first:

```powershell
cd physiocare-center
npm install
npm run dev
```

Open the local URL printed in the terminal (default: `http://localhost:5173`).

### Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

### Vercel
1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Keep the Vite preset (`npm run build` / `dist`). `vercel.json` handles client-side route rewrites.

### Netlify
1. Push the repository to GitHub.
2. Import the repository in [Netlify](https://www.netlify.com/) with build command `npm run build` and publish directory `dist`.
3. `public/_redirects` handles SPA route fallbacks.
