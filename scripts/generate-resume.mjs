/**
 * Generates a clean one-page placeholder resume PDF in public/.
 * Replace the output with Garima's real resume PDF when available —
 * keep the file name, or update resume.fileName in src/data/content.js.
 *
 * Run with: node scripts/generate-resume.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const OUT = resolve(process.cwd(), "public/Garima_Tiwari_Resume.pdf");

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const accent = "0.545 0.361 0.965"; // violet
const ink = "0.11 0.11 0.15";

const body = [
  { t: "Full Stack Developer · Computer Science Engineering Student", s: 11, f: "F2", c: ink },
  { t: "" },
  { t: "Lucknow, Uttar Pradesh, India", s: 10 },
  { t: "garimatiwari014@gmail.com", s: 10 },
  { t: "" },
  { h: "SUMMARY" },
  { t: "Computer Science undergraduate with hands-on experience in full-stack web development" },
  { t: "using JavaScript, React.js, Node.js, Express.js, Python, Flask, MySQL, and MongoDB." },
  { t: "Experienced in developing RESTful APIs, integrating frontend and backend services," },
  { t: "implementing JWT authentication, and building database-driven applications." },
  { t: "" },
  { h: "SKILLS" },
  { t: "Languages: Java, JavaScript, Python, C" },
  { t: "Frontend: React.js, HTML5, CSS3, Tailwind CSS" },
  { t: "Backend: Node.js, Express.js, Flask, REST APIs" },
  { t: "Databases: MongoDB, MySQL, SQL" },
  { t: "Tools: Git, GitHub, Postman, MongoDB Atlas, Render, Vercel" },
  { t: "Concepts: DSA, OOP, DBMS, JWT Authentication, API Integration, Debugging" },
  { t: "" },
  { h: "EXPERIENCE" },
  { t: "SRDT Pvt. Ltd. — Full Stack MERN Intern" },
  { t: "- Responsive frontend components with React.js and Tailwind CSS; backend with Node.js/Express.js." },
  { t: "- RESTful APIs with MongoDB integration and JWT-based authentication." },
  { t: "- API testing with Postman; version control with Git and GitHub." },
  { t: "SRDT Pvt. Ltd. — Full Stack Python Intern" },
  { t: "- Backend modules with Python and Flask; REST API functionality and relational database integration." },
  { t: "- Data handling, testing, debugging, and documentation." },
  { t: "" },
  { h: "PROJECTS" },
  { t: "GoLocal — Voice-Enabled Ride Booking Platform (React.js, Node.js, Express.js, MongoDB) — In Progress" },
  { t: "Airbnb Clone (Node.js, Express.js, MongoDB, EJS)" },
  { t: "AI Codebase Navigator (React.js, Node.js, MongoDB)" },
  { t: "Dentist Appointment Booking System (Python, Flask, MySQL, HTML, CSS, JavaScript)" },
  { t: "" },
  { h: "ACHIEVEMENTS" },
  { t: "SIH Grand Finalist 2024 · GenAI Hackathon 2025 Participant" },
  { t: "400+ problems solved on LeetCode · Alumni Coordinator" },
  { t: "" },
  { h: "EDUCATION" },
  { t: "B.Tech, Computer Science and Engineering — Shri Ramswaroop Memorial College of" },
  { t: "Engineering & Management (2023–2027)" },
  { t: "Intermediate — Shakuntala Inter College (2022)" },
];

let y = 770;
const ops = [];
ops.push("1 1 1 rg", "0 0 612 792 re f");
// accent header band
ops.push(`${accent} rg`, "0 748 612 44 re f");
ops.push("1 1 1 rg", "BT /F2 24 Tf 48 762 Td (Garima Tiwari) Tj ET");
ops.push(`${accent} rg`, "BT /F2 8 Tf 488 766 Td (PLACEHOLDER) Tj ET");

for (const line of body) {
  if (line.h) {
    y -= 8;
    ops.push(`${accent} rg`, `BT /F2 11 Tf 48 ${y} Td (${esc(line.h)}) Tj ET`);
    ops.push(`${accent} RG 0.8 w 48 ${y - 4} m 564 ${y - 4} l S`);
    y -= 16;
  } else if (line.t) {
    const font = line.f ?? "F1";
    const size = line.s ?? 10;
    const color = line.c ?? "0.2 0.2 0.25";
    ops.push(`${color} rg`, `BT /${font} ${size} Tf 48 ${y} Td (${esc(line.t)}) Tj ET`);
    y -= 15;
  } else {
    y -= 8;
  }
}

const content = ops.join("\n");

const objects = [];
objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
objects[3] =
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>";
objects[4] = `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`;
objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
objects[6] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

let pdf = "%PDF-1.4\n";
const offsets = [];
for (let i = 1; i <= 6; i++) {
  offsets[i] = Buffer.byteLength(pdf, "latin1");
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefPos = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 7\n0000000000 65535 f \n`;
for (let i = 1; i <= 6; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, Buffer.from(pdf, "latin1"));
console.log(`Resume placeholder written to ${OUT}`);
