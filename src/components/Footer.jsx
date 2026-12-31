import { ArrowUp } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";
import { education, profile, resume } from "../data/content.js";

const college = education[0]?.institution ?? "";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-900/60">
      <div className="wrap px-6 py-12 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* brand */}
          <div className="max-w-sm text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-white">
              Garima<span className="text-violet-400"> Tiwari</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {profile.role} · {profile.location}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{college}</p>
          </div>

          {/* quick links */}
          <nav aria-label="Footer" className="flex flex-col items-center gap-2 md:items-start">
            <a href="#projects" className="focus-ring text-sm text-slate-400 transition-colors hover:text-violet-300">Projects</a>
            <a href="#experience" className="focus-ring text-sm text-slate-400 transition-colors hover:text-violet-300">Experience</a>
            <a href="#achievements" className="focus-ring text-sm text-slate-400 transition-colors hover:text-violet-300">Achievements</a>
            <a
              href={resume.fileName}
              download={resume.downloadAttribute}
              className="focus-ring text-sm text-slate-400 transition-colors hover:text-violet-300"
            >
              Resume (PDF)
            </a>
          </nav>

          {/* socials + top */}
          <div className="flex flex-col items-center gap-4">
            <SocialLinks iconClass="h-4 w-4" buttonClass="justify-center" />
            <a
              href="#home"
              className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-slate-300"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.05] pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Garima Tiwari. All rights reserved.</p>
          <p className="font-mono">Designed &amp; built with React, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
