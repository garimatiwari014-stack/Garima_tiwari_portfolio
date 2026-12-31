import { motion } from "framer-motion";
import { revealProps } from "../lib/motion.js";

/**
 * Consistent section header: eyebrow tag, big title, optional description.
 */
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-14 max-w-2xl">
      {eyebrow && (
        <motion.span
          {...revealProps(0)}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.07] px-3 py-1 font-mono text-xs tracking-[0.18em] text-violet-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        {...revealProps(1)}
        className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p {...revealProps(2)} className="mt-4 text-base leading-relaxed text-slate-400">
          {description}
        </motion.p>
      )}
    </div>
  );
}
