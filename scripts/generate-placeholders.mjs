/**
 * Generates clean SVG placeholder images for projects.
 * Run: node scripts/generate-placeholders.mjs
 * 
 * These are intentionally marked "PLACEHOLDER" and styled to be clearly
 * distinguishable from real screenshots. Replace with actual project images.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";

const OUT_DIR = resolve(process.cwd(), "public/images");
mkdirSync(OUT_DIR, { recursive: true });

const projects = [
  {
    name: "golocal",
    title: "GoLocal",
    subtitle: "Voice-Enabled Platform",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    accent: "#8b5cf6",
  },
  {
    name: "airbnb-clone",
    title: "Airbnb Clone",
    subtitle: "Full-Stack Listing App",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    accent: "#38bdf8",
  },
  {
    name: "ai-codebase-navigator",
    title: "AI Codebase Navigator",
    subtitle: "Repository Explorer",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    accent: "#8b5cf6",
  },
  {
    name: "dentist-booking",
    title: "Dentist Booking",
    subtitle: "Appointment System",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    accent: "#38bdf8",
  },
];

for (const project of projects) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="grad-${project.name}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="100%" stop-color="#12121b"/>
    </linearGradient>
    <linearGradient id="accent-${project.name}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${project.accent}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="${project.accent}" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="1200" height="800" fill="url(#grad-${project.name})"/>
  
  <!-- Grid pattern -->
  <defs>
    <pattern id="grid-${project.name}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.03)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="800" fill="url(#grid-${project.name})" opacity="0.6"/>
  
  <!-- Accent glow -->
  <ellipse cx="600" cy="400" rx="400" ry="300" fill="url(#accent-${project.name})" filter="blur(80px)"/>
  
  <!-- Center card -->
  <rect x="350" y="250" width="500" height="300" rx="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
  
  <!-- Icon -->
  <circle cx="600" cy="360" r="50" fill="${project.accent}" opacity="0.15"/>
  <path d="${project.icon}" transform="translate(575, 335)" fill="${project.accent}" stroke="none"/>
  
  <!-- Text -->
  <text x="600" y="460" font-family="Inter, system-ui, sans-serif" font-size="32" font-weight="700" fill="white" text-anchor="middle">${project.title}</text>
  <text x="600" y="490" font-family="Inter, system-ui, sans-serif" font-size="16" fill="rgba(203,213,225,0.7)" text-anchor="middle">${project.subtitle}</text>
  
  <!-- Placeholder badge -->
  <rect x="510" y="175" width="180" height="32" rx="16" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.3)" stroke-width="1"/>
  <text x="600" y="197" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="rgba(139,92,246,0.9)" text-anchor="middle" letter-spacing="1.5">PLACEHOLDER</text>
  
  <!-- Bottom instruction -->
  <text x="600" y="640" font-family="Inter, system-ui, sans-serif" font-size="13" fill="rgba(148,163,184,0.5)" text-anchor="middle">Replace with actual project screenshot in public/images/${project.name}.png</text>
</svg>`;

  const outPath = resolve(OUT_DIR, `${project.name}.png`);
  
  // For now, write SVG placeholders (browsers render them fine)
  // In production, you'd convert these to PNG with sharp or similar
  writeFileSync(outPath.replace('.png', '.svg'), svg);
  console.log(`✓ Generated placeholder: ${project.name}.svg`);
}

console.log(`\n📁 Placeholders created in public/images/`);
console.log(`📸 Replace these with your actual project screenshots!`);
