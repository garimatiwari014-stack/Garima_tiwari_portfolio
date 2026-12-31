import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { about, profile } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

function HighlightCard({ value, label, index }) {
  return (
    <motion.div {...revealProps(index)} className="glass-card glass-card-hover p-5">
      <p className="text-2xl font-extrabold tracking-tight text-white">{value}</p>
      <p className="mt-1.5 text-sm text-slate-400">{label}</p>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      {/* ambient side glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="wrap relative">
        <SectionHeading
          eyebrow="01 · About"
          title="A builder at heart, an engineer in practice."
          description="Full-stack development with a problem-solving mindset."
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* narrative */}
          <motion.div {...revealProps(0)} className="space-y-5">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-slate-300/90 sm:text-lg sm:leading-8">
                {paragraph}
              </p>
            ))}

            <div className="glass-card mt-6 flex items-start gap-3 border-violet-400/20 bg-violet-500/[0.05] p-4">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-slate-300">
                Based in <span className="font-semibold text-white">{profile.location}</span>, currently pursuing{" "}
                <span className="font-semibold text-white">B.Tech in Computer Science &amp; Engineering (Oct 2023–2027)</span> at{" "}
                Shri Ramswaroop Memorial College of Engineering &amp; Management.
              </p>
            </div>
          </motion.div>

          {/* highlights */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {about.highlights.map((h, i) => (
                <HighlightCard key={h.label} value={h.value} label={h.label} index={i} />
              ))}
            </div>

            <motion.div
              {...revealProps(4)}
              className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/10 via-transparent to-sky-500/10 p-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Currently</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Sharpening Data Structures &amp; Algorithms, building voice-first web experiences, and
                exploring what makes products feel accessible and reliable.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
