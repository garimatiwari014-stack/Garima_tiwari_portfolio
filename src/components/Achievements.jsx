import { motion } from "framer-motion";
import { Sparkles, Target, Trophy, Users } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { achievements } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

const icons = {
  trophy: Trophy,
  sparkles: Sparkles,
  target: Target,
  users: Users,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative">
      <div className="wrap">
        <SectionHeading
          eyebrow="05 · Achievements"
          title="Recognition, competition, and consistency."
          description="Milestones from hackathons, problem-solving practice, and coordination work."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement, i) => {
            const Icon = icons[achievement.icon] ?? Trophy;
            return (
              <motion.li key={achievement.title} {...revealProps(i)} className="h-full">
                <article className="glass-card glass-card-hover group relative h-full overflow-hidden p-6">
                  <span
                    className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    style={{ opacity: 0.5 }}
                    aria-hidden="true"
                  />
                  <span className="relative grid h-12 w-12 place-items-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-sky-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-5 text-base font-semibold leading-snug text-white">
                    {achievement.title}
                  </h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-slate-400">
                    {achievement.description}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
