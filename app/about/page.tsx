"use client";

import { motion } from "framer-motion";
import { Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, Download, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, slideInLeft, slideInRight, scaleIn } from "@/lib/motion";
import { BRAND } from "@/lib/data";
import { useTranslations } from "next-intl";

const socials = [
  { icon: Github, href: BRAND.github, label: "GitHub" },
  { icon: Twitter, href: BRAND.twitter, label: "Twitter" },
  { icon: Linkedin, href: BRAND.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${BRAND.email}`, label: "Email" },
];

const timeline = [
  {
    id: "1",
    type: "work",
    role: "Senior Frontend Engineer",
    org: "Vercel",
    period: "2022 — Present",
    location: "Remote",
    description:
      "Lead the design system team, shipping accessible component libraries used by thousands of developers. Drove a 40% reduction in bundle size across the platform through strategic code-splitting and tree-shaking.",
    tags: ["Next.js", "TypeScript", "Design Systems"],
  },
  {
    id: "2",
    type: "work",
    role: "Frontend Engineer",
    org: "Linear",
    period: "2020 — 2022",
    location: "San Francisco, CA",
    description:
      "Built core product features for the issue tracking platform, including real-time collaboration, keyboard-first navigation, and a custom rich-text editor. Improved perceived performance by 60% through optimistic UI patterns.",
    tags: ["React", "GraphQL", "Framer Motion"],
  },
  {
    id: "3",
    type: "work",
    role: "UI Engineer",
    org: "Stripe",
    period: "2018 — 2020",
    location: "San Francisco, CA",
    description:
      "Contributed to Stripe's developer dashboard and documentation site. Owned the interactive API explorer and built reusable chart components for the analytics suite.",
    tags: ["React", "D3.js", "CSS-in-JS"],
  },
  {
    id: "4",
    type: "education",
    role: "B.S. Computer Science",
    org: "UC Berkeley",
    period: "2014 — 2018",
    location: "Berkeley, CA",
    description:
      "Graduated with honors. Focused on human-computer interaction and programming languages. Teaching assistant for the introductory web development course for two semesters.",
    tags: ["HCI", "Algorithms", "Web Dev"],
  },
];

const skills = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Rust"] },
  { category: "Frameworks", items: ["Next.js", "React", "Svelte", "Node.js"] },
  { category: "Tooling", items: ["Vite", "Webpack", "Turborepo", "Docker"] },
  { category: "Design", items: ["Figma", "Framer", "Tailwind CSS", "CSS Animations"] },
];

export default function AboutPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24 pb-32">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-rose-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Page header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4">
            {t("about.label")}
          </span>
          <h1 className="font-space-grotesk text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t("about.heading")}
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed">
            {t("about.subheading")}
          </p>
        </motion.div>

        {/* Asymmetric two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN — Avatar + socials */}
          <motion.aside
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="lg:sticky lg:top-28 flex flex-col gap-6"
          >
            {/* Avatar */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-rose-500/30 to-orange-500/20 blur-md opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/8 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <img
                  src="https://static.wikia.nocookie.net/prototype/images/2/25/Alexander_Mercer.png/revision/latest?cb=20120304015459"
                  alt="Alex Mercer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.style.background =
                        "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)";
                      const initials = document.createElement("div");
                      initials.className =
                        "absolute inset-0 flex items-center justify-center text-6xl font-bold text-white/20 font-space-grotesk";
                      initials.textContent = "AM";
                      parent.appendChild(initials);
                    }
                  }}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>

            {/* Name + location */}
            <div>
              <h2 className="font-space-grotesk text-xl font-semibold text-white mb-1">
                {BRAND.name}
              </h2>
              <p className="text-rose-400 text-sm font-medium mb-3">
                {BRAND.tagline}
              </p>
              <div className="flex items-center gap-1.5 text-white/40 text-sm">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/6 bg-white/3 hover:bg-white/6 hover:border-white/12 text-white/60 hover:text-white transition-all duration-200 group"
                >
                  <Icon className="w-4 h-4 flex-shrink-0 text-rose-400 group-hover:text-rose-300 transition-colors" />
                  <span className="text-sm font-medium">{label}</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-60 transition-opacity" />
                </motion.a>
              ))}
            </div>

            {/* Resume CTA */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white text-sm font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_28px_rgba(168,85,247,0.5)] transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              {t("about.downloadResume")}
            </motion.a>
          </motion.aside>

          {/* RIGHT COLUMN — Bio + timeline + skills */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-14"
          >
            {/* Bio */}
            <motion.section variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">
                {t("about.bioLabel")}
              </h3>
              <div className="space-y-4 text-white/65 leading-relaxed text-[15px]">
                <p>
                  {t("about.bio1")}
                </p>
                <p>
                  {t("about.bio2")}
                </p>
                <p>
                  {t("about.bio3")}
                </p>
              </div>
            </motion.section>

            {/* Skills grid */}
            <motion.section variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xs font-semibold uppercase tracking-widest text-white/30 mb-6">
                {t("about.skillsLabel")}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {skills.map((group) => (
                  <div
                    key={group.category}
                    className="p-4 rounded-xl border border-white/6 bg-white/2"
                  >
                    <p className="text-xs font-semibold text-rose-400 mb-3 uppercase tracking-wider">
                      {group.category}
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="text-sm text-white/55">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Timeline */}
            <motion.section variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xs font-semibold uppercase tracking-widest text-white/30 mb-8">
                {t("about.experienceLabel")}
              </h3>

              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-rose-500/40 via-white/8 to-transparent" />

                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="flex flex-col gap-10 pl-8"
                >
                  {timeline.map((entry) => (
                    <motion.li
                      key={entry.id}
                      variants={fadeInUp}
                      className="relative group"
                    >
                      {/* Dot */}
                      <div className="absolute -left-8 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-rose-500 bg-[#0a0a0a] shadow-[0_0_8px_rgba(168,85,247,0.5)] group-hover:shadow-[0_0_14px_rgba(168,85,247,0.8)] transition-shadow duration-300" />

                      <div className="p-5 rounded-xl border border-white/6 bg-white/2 hover:bg-white/4 hover:border-white/10 transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.2)]">
                        {/* Header row */}
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <span
                                className={`inline-block w-1.5 h-1.5 rounded-full ${
                                  entry.type === "work"
                                    ? "bg-rose-400"
                                    : "bg-orange-400"
                                }`}
                              />
                              <span className="text-xs font-medium text-white/30 uppercase tracking-wider">
                                {entry.type === "work" ? t("about.work") : t("about.education")}
                              </span>
                            </div>
                            <h4 className="font-space-grotesk font-semibold text-white text-base">
                              {entry.role}
                            </h4>
                            <p className="text-rose-400 text-sm font-medium">
                              {entry.org}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1 text-right">
                            <div className="flex items-center gap-1.5 text-white/35 text-xs">
                              <Calendar className="w-3 h-3" />
                              <span>{entry.period}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-white/35 text-xs">
                              <MapPin className="w-3 h-3" />
                              <span>{entry.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-white/50 leading-relaxed mb-4">
                          {entry.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.section>

            {/* Bottom CTA */}
            <motion.div
              variants={scaleIn}
              className="p-8 rounded-2xl border border-white/6 bg-gradient-to-br from-rose-500/8 to-orange-500/5 text-center"
            >
              <p className="text-white/70 text-sm mb-2">{t("about.ctaLabel")}</p>
              <h4 className="font-space-grotesk text-xl font-semibold text-white mb-5">
                {t("about.ctaHeading")}
              </h4>
              <motion.a
                href={`mailto:${BRAND.email}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-white/90 transition-colors duration-200 shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
              >
                <Mail className="w-4 h-4" />
                {t("about.ctaButton")}
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}