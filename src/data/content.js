/**
 * ────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for all portfolio content.
 *  Update personal details, links, projects and copy here — the
 *  components read everything from this file.
 *
 *  Placeholders marked TODO have no verified value yet.
 *  Empty-string URLs render as visibly disabled controls (they are
 *  intentionally NOT clickable fake links).
 * ────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Garima Tiwari",
  nameInitials: "GT",
  role: "Software Engineer · Full Stack Developer",
  location: "Lucknow, Uttar Pradesh, India",
  phone: "+91 8810782225",
  email: "garimatiwari014@gmail.com",
  availability: "Open to Opportunities",
  heroHeading: "Hi, I'm Garima Tiwari.",
  heroHeadline: "Building Digital Experiences Through Code.",
  heroDescription:
    "I'm a Computer Science Engineering student and Full Stack Developer passionate about building scalable web applications, solving complex problems, and transforming ideas into meaningful digital products.",
};

/** Resume — the actual resume PDF. */
export const resume = {
  fileName: "/resume.pdf",
  downloadAttribute: "Garima_Tiwari_Resume.pdf",
};

export const socials = [
  {
    id: "github",
    label: "GitHub",
    icon: "github",
    url: "https://github.com/garimatiwari014-stack",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://linkedin.com/in/garima-tiwari-7b6576294",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    icon: "leetcode",
    url: "https://leetcode.com/u/tiwari_garima/",
  },
];

export const about = {
  paragraphs: [
    "Computer Science undergraduate with hands-on experience in full-stack web development using JavaScript, React.js, Node.js, Express.js, and SQL. Experienced in building RESTful APIs, integrating frontend and backend services, implementing JWT authentication, and developing database-driven applications using MySQL and MongoDB.",
    "Strong foundation in Data Structures, Algorithms, OOP, DBMS, debugging, and problem-solving. Interested in building reliable, scalable web applications and contributing to engineering teams.",
  ],
  highlights: [
    { value: "400+", label: "LeetCode problems solved" },
    { value: "SIH", label: "Grand Finalist 2024" },
    { value: "MERN", label: "Full stack development experience" },
    { value: "2027", label: "B.Tech CSE graduate" },
  ],
};

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    span: "lg:col-span-2 lg:row-span-1",
    icon: "code",
    skills: [
      { name: "Java" },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "C" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    span: "",
    icon: "layout",
    skills: [
      { name: "React.js" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    span: "",
    icon: "server",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Flask" },
      { name: "RESTful APIs" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    span: "",
    icon: "database",
    skills: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "SQL" },
      { name: "CRUD Operations" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    span: "",
    icon: "wrench",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "MongoDB Atlas" },
      { name: "Render" },
      { name: "Vercel" },
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    span: "lg:col-span-2",
    icon: "brain",
    skills: [
      { name: "DSA" },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "HTTP" },
      { name: "JWT Authentication" },
      { name: "API Integration" },
      { name: "Debugging" },
    ],
  },
];

export const experience = [
  {
    company: "SRDT Pvt. Ltd.",
    role: "Full Stack MERN Intern",
    summary:
      "Developed responsive frontend components and backend functionality across the MERN stack with JWT authentication and MongoDB integration.",
    points: [
      "Developed responsive frontend components using React.js and Tailwind CSS, focusing on reusable UI components and user-friendly interfaces.",
      "Built backend functionality using Node.js and Express.js, developed RESTful APIs, and integrated services with MongoDB.",
      "Implemented JWT-based authentication and handled frontend-backend data flow through API integration.",
      "Tested API endpoints using Postman, debugged application issues, and maintained code using Git and GitHub.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Postman", "Git"],
  },
  {
    company: "SRDT Pvt. Ltd.",
    role: "Full Stack Python Intern",
    summary:
      "Developed backend modules and REST API functionality in Python with relational database integration.",
    points: [
      "Developed backend modules using Python and Flask, implementing application logic and REST API functionality.",
      "Integrated relational databases with backend modules and worked on data handling, testing, debugging, and documentation.",
    ],
    stack: ["Python", "Flask", "REST API", "Relational Databases", "Testing", "Debugging"],
  },
];

export const projects = [
  {
    id: "golocal",
    name: "GoLocal: Voice-Enabled Ride Booking Platform",
    tagline: "A voice-first MERN platform built for accessibility.",
    description:
      "Developing a full-stack MERN ride-booking platform with a voice-first interface for visually impaired and general users.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Implementing voice-based registration, login, and ride-booking workflows for hands-free interaction.",
      "Designing driver allocation using a Circular Queue data structure to distribute ride requests among available drivers efficiently.",
    ],
    status: "in-progress",
    githubUrl: "",
    liveUrl: "",
    accent: "violet",
    image: "/images/golocal.png",
  },
  {
    id: "airbnb-clone",
    name: "Airbnb Clone",
    tagline: "Full-stack accommodation listing application.",
    description:
      "Developed a full-stack web application with listing management, search and filtering, user authentication, and CRUD operations.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS"],
    features: [
      "Integrated Express.js backend services with MongoDB for application data management and deployed using Render.",
    ],
    status: null,
    githubUrl: "",
    liveUrl: "",
    accent: "blue",
    image: "/images/airbnb-clone.png",
  },
  {
    id: "ai-codebase-navigator",
    name: "AI Codebase Navigator",
    tagline: "Explore GitHub repositories, interactively.",
    description:
      "Built an interactive web application to explore GitHub repositories and understand codebase structure.",
    stack: ["React.js", "Node.js", "MongoDB"],
    features: [
      "Integrated frontend and backend functionality and implemented JWT-based authentication.",
    ],
    status: null,
    githubUrl: "",
    liveUrl: "",
    accent: "violet",
    image: "/images/ai-codebase-navigator.png",
  },
  {
    id: "dentist-booking",
    name: "Dentist Appointment Booking System",
    tagline: "Database-driven appointment management.",
    description:
      "Developed a database-driven appointment management application with patient registration, doctor details, and appointment scheduling.",
    stack: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    features: [
      "Integrated Flask backend with MySQL to manage patient, doctor, and appointment records.",
    ],
    status: null,
    githubUrl: "",
    liveUrl: "",
    accent: "blue",
    image: "/images/dentist-booking.png",
  },
];

export const achievements = [
  {
    title: "400+ Problems Solved on LeetCode",
    description:
      "Solved 400+ problems on LeetCode, strengthening DSA and algorithmic problem-solving skills.",
    icon: "target",
  },
  {
    title: "SIH Grand Finalist 2024",
    description:
      "Reached the grand finale of Smart India Hackathon 2024, one of the world's largest national-level hackathons.",
    icon: "trophy",
  },
  {
    title: "GenAI Hackathon 2025 — Participant",
    description:
      "Participated in a Generative AI hackathon, exploring applied AI problem solving under time constraints.",
    icon: "sparkles",
  },
  {
    title: "Alumni Coordinator",
    description:
      "Supported communication, information sharing, follow-ups, and coordination as an alumni coordinator.",
    icon: "users",
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science and Engineering",
    institution: "Shri Ramswaroop Memorial College of Engineering & Management, Lucknow",
    period: "Oct 2023 – 2027",
    icon: "graduation",
  },
  {
    degree: "Intermediate",
    institution: "Shakuntala Inter College, Kushinagar",
    period: "2022",
    icon: "book",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  heading: "Let's Build Something Amazing Together.",
  description:
    "I'm always interested in connecting with developers, recruiters, and people working on exciting technology projects.",
  email: profile.email,
  location: profile.location,
};
