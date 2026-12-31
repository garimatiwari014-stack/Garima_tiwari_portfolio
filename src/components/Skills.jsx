import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  LayoutTemplate,
  ServerCog,
  Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { skillCategories } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

const icons = {
  code: Code2,
  layout: LayoutTemplate,
  server: ServerCog,
  database: Database,
  wrench: Wrench,
  brain: BrainCircuit,
};

function SkillChip({ name }) {
  return (
    <span className="chip transition-colors duration-200 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200">
      {name}
    </span>
  );
}

function CategoryCard({ category, index }) {
  const Icon = icons[category.icon] ?? Code2;

  return (
    <motion.article
      {...revealProps(index)}
      className={`glass-card glass-card-hover group relative overflow-hidden p-6 ${category.span}`}
    >
      {/* hover accent line */}
      <span
        className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="mb-5 flex items-center gap-3.5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-sky-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-base font-semibold text-white">{category.title}</h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <SkillChip name={skill.name} />
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative border-t border-white/[0.04] bg-ink-900/40">
      <div className="wrap">
        <SectionHeading
          eyebrow="02 · Skills"
          title="A toolkit built for the full stack."
          description="From pixel-level frontend work to API design, data modelling, and the engineering fundamentals underneath."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-auto lg:grid-cols-4">
          {skillCategories.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>

        <motion.p {...revealProps(6)} className="mt-8 text-sm text-slate-500">
          Continuously expanding — currently deepening backend architecture, system design, and algorithmic
          problem solving.
        </motion.p>
      </div>
    </section>
  );
}
