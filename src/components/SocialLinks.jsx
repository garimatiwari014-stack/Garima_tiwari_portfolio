import { Github, Linkedin } from "lucide-react";
import { socials } from "../data/content.js";

/** LeetCode has no lucide icon — inline brand mark (simple terminal glyph). */
function LeetCodeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 4h8a4 4 0 0 1 4 4v1" />
      <path d="M9 20h8a4 4 0 0 0 4-4v-1" />
      <path d="M3 9l5 5" />
      <circle cx="6" cy="6" r="0" />
    </svg>
  );
}

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
};

/**
 * Renders profile social buttons. Profiles without a configured URL are
 * rendered as visibly disabled controls (never as fake/broken links).
 */
export default function SocialLinks({ iconClass = "h-5 w-5", buttonClass = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${buttonClass}`}>
      {socials.map((social) => {
        const Icon = iconMap[social.icon] ?? iconMap.github;
        const enabled = Boolean(social.url);
        const base =
          "focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200";
        return (
          <li key={social.id}>
            {enabled ? (
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile`}
                title={social.label}
                className={`${base} hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-violet-300`}
              >
                <Icon className={iconClass} />
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={`${social.label} — add your profile URL in src/data/content.js`}
                className={`${base} cursor-not-allowed opacity-40`}
              >
                <Icon className={iconClass} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
