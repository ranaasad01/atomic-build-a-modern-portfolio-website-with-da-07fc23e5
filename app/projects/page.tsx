"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2 as Github, ArrowRight, Sparkles } from 'lucide-react';
import { useTranslations } from "next-intl";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import type { Variants } from "framer-motion";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: "1",
    title: "Luminary Design System",
    description:
      "A comprehensive component library built for scale. Includes 80+ accessible components, dark mode support, and a Figma plugin for seamless design-to-code handoff.",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    liveUrl: "https://luminary.design",
    githubUrl: "https://github.com/alexmercer/luminary",
    featured: true,
  },
  {
    id: "2",
    title: "Orbit Analytics Dashboard",
    description:
      "Real-time analytics platform processing 2M+ events per day. Features interactive charts, custom report builder, and team collaboration tools.",
    tags: ["Next.js", "TypeScript", "Recharts", "PostgreSQL"],
    image: "https://i.ytimg.com/vi/glCQ5z3yMno/maxresdefault.jpg",
    liveUrl: "https://orbit.app",
    githubUrl: "https://github.com/alexmercer/orbit",
    featured: true,
  },
  {
    id: "3",
    title: "Pulse E-Commerce Platform",
    description:
      "Full-stack storefront with headless CMS, Stripe payments, and a custom recommendation engine that boosted average order value by 34%.",
    tags: ["Next.js", "Stripe", "Sanity", "Tailwind CSS"],
    image: "https://www.macrohype.com/wp-content/uploads/2025/07/Pulse-E-Commerce-Summit-2025.jpg",
    liveUrl: "https://pulse.store",
    githubUrl: "https://github.com/alexmercer/pulse",
    featured: true,
  },
  {
    id: "4",
    title: "Beacon CLI Tool",
    description:
      "Developer productivity CLI that automates project scaffolding, dependency auditing, and deployment pipelines. 4k+ weekly downloads on npm.",
    tags: ["Node.js", "TypeScript", "CLI", "npm"],
    image: "https://external-preview.redd.it/beacon-a-tool-for-tracking-batching-errors-in-your-codebase-v0-a3l2b201Nm4xMzVoMbUeLBRBiFeogm6qM90WbWtnrrdKGKtSwT3i-FS2IitY.png?width=640&crop=smart&format=pjpg&auto=webp&s=cd8f3ea3d717311ff511a465b249e387ed020206",
    liveUrl: "https://beacon.dev",
    githubUrl: "https://github.com/alexmercer/beacon",
  },
  {
    id: "5",
    title: "Wavelength Music App",
    description:
      "Collaborative playlist builder with real-time sync, mood-based recommendations, and a visualizer powered by the Web Audio API.",
    tags: ["React", "WebSockets", "Web Audio API", "Firebase"],
    image: "https://play-lh.googleusercontent.com/qC5JlWE5PRzvIPlDVnP7FDRGO3AVOTuuEWoszjVL-DptKsuDotjy6ak5kqnDtGk0TcQ4ZcoaAtN2Ai_rMFY5=w240-h480-rw",
    liveUrl: "https://wavelength.fm",
    githubUrl: "https://github.com/alexmercer/wavelength",
  },
  {
    id: "6",
    title: "Cartographer Maps SDK",
    description:
      "Lightweight mapping SDK with vector tile support, custom theming, and offline-first architecture. Used by 12 production apps.",
    tags: ["TypeScript", "WebGL", "Maps", "SDK"],
    image: "http://cdnapi.kaltura.com/p/3057483/sp/305748300/thumbnail/entry_id/1_giyu0qc3/width/400",
    liveUrl: "https://cartographer.io",
    githubUrl: "https://github.com/alexmercer/cartographer",
  },
  {
    id: "7",
    title: "Relay Notification Service",
    description:
      "Multi-channel notification infrastructure supporting email, SMS, push, and webhooks. Handles 500k+ messages per month with 99.9% delivery rate.",
    tags: ["Node.js", "Redis", "PostgreSQL", "AWS"],
    image: "https://relaypro.com/wp-content/uploads/2025/08/connected-hardware-homepage-hero-web.webp",
    liveUrl: "https://relay.io",
    githubUrl: "https://github.com/alexmercer/relay",
  },
  {
    id: "8",
    title: "Prism AI Writing Assistant",
    description:
      "AI-powered writing tool with tone adjustment, grammar correction, and style suggestions. Integrates with Notion, Google Docs, and Slack.",
    tags: ["Next.js", "OpenAI", "TypeScript", "Notion API"],
    image: "https://www.storyprism.io/_next/image?url=%2Fheader_image.png&w=3840&q=75",
    liveUrl: "https://prism.ai",
    githubUrl: "https://github.com/alexmercer/prism",
  },
  {
    id: "9",
    title: "Scaffold Dev Environment",
    description:
      "One-command dev environment setup using Docker Compose, with pre-configured linting, testing, and CI/CD pipelines for modern web projects.",
    tags: ["Docker", "GitHub Actions", "Bash", "DevOps"],
    image: "https://images.ctfassets.net/pdf29us7flmy/3jaqihGN7QFUwrirnJeupy/b19ec2688bde4491153ce534673b9769/DIZv_XTw.png?w=720&q=100&fm=jpg",
    liveUrl: "https://scaffold.dev",
    githubUrl: "https://github.com/alexmercer/scaffold",
  },
];

const ALL_TAG = "All";

const cardHover: Variants = {
  rest: { y: 0, boxShadow: "0 0 0 0 rgba(168,85,247,0)" },
  hover: {
    y: -6,
    boxShadow: "0 20px 40px -12px rgba(168,85,247,0.18)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const tagPill: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
};

export default function ProjectsPage() {
  const t = useTranslations();
  const [activeTag, setActiveTag] = useState<string>(ALL_TAG);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => p.tags.forEach((tag) => tagSet.add(tag)));
    return [ALL_TAG, ...Array.from(tagSet).sort()];
  }, []);

  const filtered = useMemo(() => {
    if (activeTag === ALL_TAG) return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24 pb-32">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-orange-600/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-16"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">
              {t("projects.eyebrow")}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-space-grotesk text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance mb-5"
          >
            {t("projects.heading")}
            <span className="block bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              {t("projects.headingAccent")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base md:text-lg text-white/50 leading-relaxed max-w-2xl text-pretty"
          >
            {t("projects.subheading")}
          </motion.p>
        </motion.div>

        {/* Tag filter */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <motion.button
                key={tag}
                variants={tagPill}
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                  activeTag === tag
                    ? "bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                    : "bg-white/4 border-white/8 text-white/50 hover:text-white/80 hover:border-white/16 hover:bg-white/8"
                }`}
              >
                {tag}
              </motion.button>
            ))}
          </div>

          <p className="mt-4 text-xs text-white/30">
            {t("projects.showing")}{" "}
            <span className="text-white/60 font-medium">{filtered.length}</span>{" "}
            {t("projects.of")}{" "}
            <span className="text-white/60 font-medium">{projects.length}</span>{" "}
            {t("projects.projectsLabel")}
          </p>
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTag}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <p className="text-white/30 text-lg">{t("projects.noResults")}</p>
            <button
              onClick={() => setActiveTag(ALL_TAG)}
              className="mt-4 text-sm text-rose-400 hover:text-rose-300 transition-colors"
            >
              {t("projects.clearFilter")}
            </button>
          </motion.div>
        )}

        {/* CTA strip */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-24 rounded-2xl border border-white/8 bg-white/3 p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-600/8 to-orange-600/4 pointer-events-none" />
          <div className="relative">
            <p className="text-lg font-semibold text-white mb-1">
              {t("projects.cta.heading")}
            </p>
            <p className="text-sm text-white/50">{t("projects.cta.sub")}</p>
          </div>
          <Link
            href="/contact"
            className="relative flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:shadow-[0_0_28px_rgba(168,85,247,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            {t("projects.cta.button")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const t = useTranslations();

  const cardVariant: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: index * 0.05 },
    },
  };

  return (
    <motion.article
      variants={cardVariant}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group relative flex flex-col rounded-2xl border border-white/8 bg-white/3 overflow-hidden cursor-default"
      style={{ willChange: "transform" }}
    >
      {/* Hover glow border */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 ring-rose-500/30" />

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 backdrop-blur-sm">
          <Sparkles className="w-3 h-3 text-rose-400" />
          <span className="text-[10px] font-semibold text-rose-300 uppercase tracking-wider">
            {t("projects.featured")}
          </span>
        </div>
      )}

      {/* Image */}
      <motion.div
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.03, transition: { duration: 0.4, ease: "easeOut" } },
        }}
        className="relative h-48 overflow-hidden bg-[#141414]"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              parent.style.background =
                "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)";
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h2 className="font-space-grotesk text-base font-semibold text-white mb-2 leading-snug group-hover:text-rose-200 transition-colors duration-200">
          {project.title}
        </h2>

        <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/6 border border-white/8 text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {t("projects.liveLink")}
          </a>
          <span className="w-px h-3 bg-white/10" />
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/40 hover:text-white/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded"
          >
            <Github className="w-3.5 h-3.5" />
            {t("projects.githubLink")}
          </a>
        </div>
      </div>
    </motion.article>
  );
}