import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { EASE } from "../lib/motion.js";

/**
 * Full-screen lightbox modal for viewing project images in detail.
 * Closes on backdrop click, Escape key, or close button.
 */
export default function ProjectLightbox({ project, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/95 backdrop-blur-xl p-4 sm:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} preview`}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="focus-ring absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-ink-900/80 text-slate-300 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-ink-900 hover:text-white"
          aria-label="Close preview"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Modal content */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl"
        >
          {/* Image container */}
          <div className="relative flex-shrink-0 overflow-hidden bg-ink-950">
            <img
              src={project.image.endsWith('.svg') ? project.image.replace('.png', '.svg') : project.image}
              alt={`${project.name} screenshot`}
              className="h-auto w-full object-contain"
              style={{ maxHeight: "70vh" }}
            />
            {project.status === "in-progress" && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-sm">
                In Progress
              </span>
            )}
          </div>

          {/* Details panel */}
          <div className="border-t border-white/10 bg-ink-900/60 p-6 backdrop-blur-sm sm:p-8">
            <h2 className="text-xl font-bold text-white sm:text-2xl">{project.name}</h2>
            <p className="mt-1 text-sm font-medium text-violet-300">{project.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

            {/* Stack */}
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-400"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-lg border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-violet-200 transition-all duration-200 hover:bg-violet-500/25"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Code
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-500 cursor-not-allowed">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub (not published)
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-white/30"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-500 cursor-not-allowed">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Demo (not deployed)
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
