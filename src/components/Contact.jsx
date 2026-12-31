import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { contact } from "../data/content.js";
import { revealProps } from "../lib/motion.js";

const inputClasses =
  "focus-ring w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-200 hover:border-white/20 focus:border-violet-400/50";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // { type: 'opening' } — no fake success messages.

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  /**
   * No backend is configured, so the form composes a pre-filled email to
   * Garima's address and opens the visitor's mail client. This is a genuine
   * handoff, not a simulated success state. To use a real endpoint
   * (e.g. Formspree / your own API), replace this handler with a fetch call.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio contact — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus({ type: "opening" });
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 h-96 w-[50rem] max-w-full -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_60%,black,transparent)]" />
      </div>

      <div className="wrap relative">
        <SectionHeading eyebrow="07 · Contact" title={contact.heading} description={contact.description} />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* details column */}
          <motion.div {...revealProps(0)} className="flex flex-col gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="glass-card glass-card-hover group flex items-center gap-4 p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Email</span>
                <span className="mt-1 block truncate text-sm font-medium text-slate-200 group-hover:text-white">
                  {contact.email}
                </span>
              </span>
            </a>

            <div className="glass-card flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Location</span>
                <span className="mt-1 block text-sm font-medium text-slate-200">{contact.location}</span>
              </span>
            </div>

            <div className="glass-card flex-1 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Find me online</p>
              <div className="mt-4">
                <SocialLinks />
              </div>
            </div>
          </motion.div>

          {/* form column */}
          <motion.form
            {...revealProps(1)}
            onSubmit={handleSubmit}
            className="glass-card p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                placeholder="Tell me about your project, role, or idea…"
                value={form.message}
                onChange={handleChange}
                className={`${inputClasses} resize-y`}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="focus-ring group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.8)]"
              >
                Send Message
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>

              <a
                href="mailto:garimatiwari014@gmail.com?subject=Opportunity%20for%20Garima%20Tiwari"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
            </div>

            {status?.type === "opening" && (
              <p role="status" className="mt-4 text-sm text-slate-400">
                Opening your email client with the message pre-filled — sending it from there delivers it
                straight to {contact.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
