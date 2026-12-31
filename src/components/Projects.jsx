import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, ZoomIn } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import ProjectLightbox from "./ProjectLightbox.jsx";
import { projects } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

function ProjectLinkButton({ href, variant, children, icon: Icon }) {
  const base =
    "focus-ring inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200";

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link not published yet — set the URL in src/data/content.js"
        className={`${base} cursor-not-allowed border border-dashed border-white/15 text-slate-500`}
      >
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        variant === "primary"
          ? `${base} border border-violet-400/40 bg-violet-500/15 text-violet-200 hover:-translate-y-0.5 hover:bg-violet-500/25`
          : `${base} border border-white/15 bg-white/[0.04] text-slate-200 hover:-translate-y-0.5 hover:border-white/30`
      }
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </a>
  );
}

function ProjectCard({ project, index, onImageClick }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Use SVG placeholder if PNG doesn't exist yet
  const imageSrc = imageError 
    ? project.image.replace('.png', '.svg')
    : project.image;

  return (
    <motion.article
      {...revealProps(index)}
      className="glass-card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(139,92,246,0.4)]"
    >
      {/* Image preview with hover effect */}
      <button
        type="button"
        onClick={() => onImageClick(project)}
        className="focus-ring relative block w-full overflow-hidden bg-ink-950"
        aria-label={`View ${project.name} in full screen`}
      >
        <div className="relative aspect-[3/2] w-full">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-violet-500/10 to-sky-500/10" />
          )}
          
          <img
            src={imageSrc}
            alt={`${project.name} screenshot`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                View Full Size
              </span>
            </div>
          </div>

          {/* Status badge */}
          {project.status === "in-progress" && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/20 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              In Progress
            </span>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug text-white">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

        {/* Features */}
        <ul className="mt-4 space-y-1.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-slate-300/90">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Stack badges */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <ProjectLinkButton href={project.githubUrl} variant="primary" icon={Github}>
            GitHub
          </ProjectLinkButton>
          <ProjectLinkButton href={project.liveUrl} icon={ExternalLink}>
            Live Demo
          </ProjectLinkButton>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [lightboxProject, setLightboxProject] = useState(null);

  return (
    <>
      <section id="projects" className="section-pad relative border-t border-white/[0.04] bg-ink-900/40">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-violet-600/[0.08] blur-[130px]" />
        </div>

        <div className="wrap relative">
          <SectionHeading
            eyebrow="04 · Projects"
            title="Selected work and building blocks."
            description="Projects that pair real engineering problems — accessibility, data modelling, API design — with full-stack delivery. Click any image to view full size."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onImageClick={setLightboxProject}
              />
            ))}
          </div>

          <motion.p {...revealProps(projects.length)} className="mt-8 text-center text-sm text-slate-500">
            💡 Project screenshots are stored in <code className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-violet-300">public/images/</code> — 
            replace placeholders with your actual screenshots.
          </motion.p>
        </div>
      </section>

      {lightboxProject && (
        <ProjectLightbox project={lightboxProject} onClose={() => setLightboxProject(null)} />
      )}
    </>
  );
}
