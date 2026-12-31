import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { education } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

const icons = {
  graduation: GraduationCap,
  book: BookOpen,
};

export default function Education() {
  return (
    <section id="education" className="section-pad relative border-t border-white/[0.04] bg-ink-900/40">
      <div className="wrap">
        <SectionHeading
          eyebrow="06 · Education"
          title="Academic foundation."
          description="Formal training behind the engineering practice."
        />

        <ol className="relative grid gap-4 lg:grid-cols-2">
          {education.map((entry, i) => {
            const Icon = icons[entry.icon] ?? GraduationCap;
            return (
              <motion.li key={entry.degree} {...revealProps(i)}>
                <article className="glass-card glass-card-hover flex h-full flex-wrap items-start gap-5 p-6 sm:flex-nowrap">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-sky-500/10 text-violet-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold text-white">{entry.degree}</h3>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-violet-300">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{entry.institution}</p>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
