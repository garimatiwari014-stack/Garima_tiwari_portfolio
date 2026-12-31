# Garima Tiwari — Software Engineer Portfolio

A premium, dark-themed developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide icons**.

## Quick start

```bash
npm install
npm run dev      # local development
npm run build    # production build (outputs to dist/)
npm run preview  # preview the production build
```

## Where to update content

Almost every piece of personal content lives in **`src/data/content.js`**:

- Name, role, location, email, summary text
- Social profile URLs (GitHub, LinkedIn, LeetCode)
- Projects (descriptions, tech stacks, GitHub/demo links, **image paths**)
- Experience entries, achievements, education
- Resume file path (`resume.fileName`) — the Download Resume buttons point to
  `public/Garima_Tiwari_Resume.pdf`. Replace that placeholder file with the
  real resume PDF (keep the same file name, or update `resume.fileName`).

Contact form: the form opens the visitor's email client with a pre-filled
message addressed to Garima (no backend, so no fake success messages). To wire
it to a real endpoint instead, update `handleSubmit` in `src/components/Contact.jsx`.

## 📸 Project Screenshots

The Projects section displays **real project images** with:
- ✨ Large image cards with zoom hover effect
- 🖼️ Full-screen lightbox modal on click
- ⌨️ Keyboard accessible (Escape to close)
- 📱 Fully responsive design

**Current:** Clean SVG placeholders marked "PLACEHOLDER"

**To add your screenshots:**
1. Drop images into `public/images/` as: `golocal.png`, `airbnb-clone.png`, `ai-codebase-navigator.png`, `dentist-booking.png`
2. Recommended: 1200×800px (3:2 ratio), PNG/JPG, under 500KB
3. Refresh browser — updates automatically!

📄 See `HOW_TO_REPLACE_SCREENSHOTS.md` for complete guide.

## Structure

```
src/
  components/   Navbar, Hero, About, Skills, Experience,
                Projects (with image cards + lightbox), Achievements, 
                Education, Contact, Footer, ProjectLightbox
  data/         content.js — single source of truth
  lib/          motion.js — shared animations

public/
  images/       Project screenshots (replace SVG placeholders with PNG/JPG)
  resume.pdf    Your actual resume
```
