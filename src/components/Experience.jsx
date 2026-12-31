import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { experience } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-500/[0.07] blur-[130px]" />
      </div>

      <div className="wrap relative">
        <SectionHeading
          eyebrow="03 · Experience"
          title="Hands-on industry experience."
          description="Internships where I shipped real features across the stack — from React interfaces to REST APIs and databases."
        />

        <div className="relative">
          {/* timeline spine */}
          <span
            className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-violet-400/60 via-white/10 to-transparent sm:block"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {experience.map((job, i) => (
              <motion.li key={job.role} {...revealProps(i)} className="relative sm:pl-12">
                {/* timeline node */}
                <span
                  className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-2 border-violet-400 bg-ink-950 shadow-[0_0_18px_rgba(139,92,246,0.8)] sm:block"
                  aria-hidden="true"
                />

                <article className="glass-card glass-card-hover group p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                        <p className="mt-0.5 text-sm font-medium text-violet-300">{job.company}</p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{job.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400/80" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {job.stack.map((tech) => (
                      <li key={tech} className="chip font-mono">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
