import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";
import { profile, resume } from "../data/content.js";
import { EASE } from "../lib/motion.js";

/* ── Ambient background: floating gradient orbs + blueprint grid ── */
function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
      <div className="animate-float-slow absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="animate-float-slow absolute -right-40 top-40 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px] [animation-delay:-3s]" />
      <div className="absolute -bottom-24 -left-32 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  );
}

/* ── Developer-themed visual: stylized code editor card ── */
const codeLines = [
  { indent: 0, key: "const", rest: " developer = {" },
  { indent: 1, key: "name", rest: ': "Garima Tiwari",' },
  { indent: 1, key: "role", rest: ': "Full Stack Developer",' },
  { indent: 1, key: "stack", rest: ': ["React", "Node", "MongoDB"],' },
  { indent: 1, key: "focus", rest: ': "scalable web apps",' },
  { indent: 1, key: "openToWork", rest: ": true," },
  { indent: 0, key: "", rest: "};" },
];

function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
      className="relative"
    >
      {/* glow */}
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-600/25 via-transparent to-sky-500/20 blur-2xl" aria-hidden="true" />

      <div className="glass-card relative overflow-hidden rounded-2xl border-white/10 bg-ink-900/90 shadow-2xl shadow-violet-950/40">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-500/70" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-amber-400/70" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/70" aria-hidden="true" />
          <span className="ml-3 font-mono text-xs text-slate-500">developer.js</span>
        </div>

        {/* code body */}
        <div className="space-y-2 px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.12, duration: 0.5, ease: EASE }}
              className="whitespace-pre"
            >
              <span className="mr-4 select-none text-slate-600">{String(i + 1).padStart(2, "0")}</span>
              <span style={{ paddingLeft: `${line.indent * 1.5}rem` }} />
              {line.key && <span className="text-sky-300">{line.key}</span>}
              <span className="text-slate-300">{line.rest}</span>
            </motion.div>
          ))}
          <div className="flex items-center gap-1 pl-14">
            <span className="animate-caret inline-block h-4 w-[2px] bg-violet-400" aria-hidden="true" />
          </div>
        </div>

        {/* status strip */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            main — up to date
          </span>
          <span>UTF-8 · JavaScript</span>
        </div>
      </div>

      {/* floating badge — MERN stack */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.6, ease: EASE }}
        className="glass-card absolute -bottom-5 -left-4 flex items-center gap-2.5 px-4 py-3 shadow-xl sm:-left-8"
      >
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-500/30 to-sky-500/20 text-violet-200" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="M8 6 3 12l5 6" />
            <path d="m16 6 5 6-5 6" />
          </svg>
        </span>
        <div>
          <p className="text-xs font-semibold text-white">Full Stack</p>
          <p className="text-[11px] text-slate-400">MERN · Flask · MySQL</p>
        </div>
      </motion.div>

      {/* floating badge — problem solving */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.6, ease: EASE }}
        className="glass-card absolute -right-3 -top-6 px-4 py-3 shadow-xl sm:-right-6"
      >
        <p className="font-mono text-lg font-bold text-white">
          400<span className="text-violet-400">+</span>
        </p>
        <p className="text-[11px] text-slate-400">LeetCode problems</p>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24">
      <AmbientBackdrop />

      <div className="wrap relative grid items-center gap-16 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-16">
        {/* Copy column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-4 py-1.5 text-sm font-medium text-emerald-300"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Hi, I'm <span className="text-gradient">Garima Tiwari</span>.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.22 }}
            className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl"
          >
            {profile.heroHeadline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.34 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-5 inline-flex items-center gap-2 text-sm text-slate-500"
          >
            <MapPin className="h-4 w-4 text-violet-400/70" aria-hidden="true" />
            {profile.location}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="focus-ring group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.8)]"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={resume.fileName}
              download={resume.downloadAttribute}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-violet-300 transition-colors duration-200 hover:text-violet-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-10"
          >
            <SocialLinks />
          </motion.div>
        </div>

        {/* Profile Photo column */}
        <div className="relative order-first lg:order-last flex items-center justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="relative w-56 sm:w-64 md:w-72 lg:w-80"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-violet-600/25 via-violet-500/15 to-sky-500/15 blur-2xl" aria-hidden="true" />
            
            {/* Photo container with fixed aspect ratio */}
            <div className="group relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/5 to-sky-500/5 p-1 transition-all duration-500 hover:border-violet-400/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
              <div className="relative h-72 overflow-hidden rounded-xl sm:h-80 md:h-[22rem] lg:h-96">
                <img
                  src="/profile.jpg"
                  alt="Garima Tiwari - Software Engineer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
                
                {/* Subtle overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-violet-900/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              </div>
            </div>

            {/* Floating badge - LeetCode (smaller and repositioned) */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6, ease: EASE }}
              className="glass-card absolute -right-2 -top-4 px-3 py-2 shadow-lg sm:-right-3 sm:-top-5"
            >
              <p className="font-mono text-sm font-bold text-white sm:text-base">
                400<span className="text-violet-400">+</span>
              </p>
              <p className="text-[9px] text-slate-400 sm:text-[10px]">LeetCode</p>
            </motion.div>

            {/* Floating badge - Full Stack (smaller and repositioned) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.6, ease: EASE }}
              className="glass-card absolute -bottom-3 -left-2 flex items-center gap-2 px-2.5 py-2 shadow-lg sm:-left-3 sm:gap-2.5 sm:px-3"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-gradient-to-br from-violet-500/30 to-sky-500/20 text-violet-200 sm:h-7 sm:w-7" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 sm:h-3.5 sm:w-3.5">
                  <path d="M8 6 3 12l5 6" />
                  <path d="m16 6 5 6-5 6" />
                </svg>
              </span>
              <div>
                <p className="text-[9px] font-semibold text-white sm:text-[10px]">Full Stack</p>
                <p className="text-[8px] text-slate-400 sm:text-[9px]">MERN · Flask</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500 transition-colors hover:text-slate-300 lg:flex"
        aria-label="Scroll to the About section"
      >
        <span className="font-mono tracking-[0.2em] uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
