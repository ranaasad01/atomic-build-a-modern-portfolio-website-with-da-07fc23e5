"use client";











import { motion, useReducedMotion } from "framer-motion";





import Link from "next/link";





import { ArrowRight, Code2 as Github, Sparkles, Star, Check, Mail, MessageCircle as Twitter, Briefcase as Linkedin, ExternalLink, Code, Layout, Terminal, Activity } from 'lucide-react';





import { useTranslations } from "next-intl";





import { BRAND } from "@/lib/data";





import {





  fadeInUp,





  fadeIn,





  staggerContainer,





  scaleIn,





  slideInLeft,





  slideInRight,





} from "@/lib/motion";











// ─── Inline data ────────────────────────────────────────────────────────────











const featuredProjects = [





  {





    id: "1",





    title: "Orbit Design System",





    description:





      "A comprehensive component library built for scale. Covers tokens, accessibility, dark mode, and full Storybook documentation.",





    tags: ["React", "TypeScript", "Storybook", "Figma"],





    image: "https://s3-alpha.figma.com/hub/file/2243587999456758553/75e4372a-8462-487a-9eef-232cbcde11ad-cover.png",





    href: "/projects",





    featured: true,





    stat: "40+ components",





  },





  {





    id: "2",





    title: "Pulse Analytics",





    description:





      "Real-time dashboard for SaaS metrics. WebSocket-driven charts, cohort analysis, and one-click CSV export.",





    tags: ["Next.js", "Recharts", "Supabase", "Tailwind"],





    image: "https://media.licdn.com/dms/image/v2/C560BAQFE9hgXdIuk8g/company-logo_200_200/company-logo_200_200/0/1630666773600/pulsedigital_logo?e=2147483647&v=beta&t=bZmZ1PqmRtJYH98AP9oD8heKWwDkKZXGbUyBxAe-vy0",





    href: "/projects",





    featured: true,





    stat: "10k+ events/s",





  },





  {





    id: "3",





    title: "Relay CMS",





    description:





      "Headless content platform with a visual block editor, multi-locale support, and a GraphQL delivery API.",





    tags: ["Node.js", "GraphQL", "PostgreSQL", "React"],





    image: "https://i.ytimg.com/vi/q6KHdgXrx-E/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCGXvDmWc8utrZPABooidTEKpUh3g",





    href: "/projects",





    featured: false,





    stat: "3 languages",





  },





];











const skills = [





  { name: "React & Next.js", category: "Frontend" },





  { name: "TypeScript", category: "Language" },





  { name: "Tailwind CSS", category: "Styling" },





  { name: "Framer Motion", category: "Animation" },





  { name: "Node.js", category: "Backend" },





  { name: "GraphQL", category: "API" },





  { name: "PostgreSQL", category: "Database" },





  { name: "Figma", category: "Design" },





  { name: "Docker", category: "DevOps" },





  { name: "Vercel", category: "Platform" },





];











const services = [





  {





    icon: Layout,





    title: "UI Engineering",





    description:





      "Pixel-perfect interfaces built with React and Tailwind. Accessible, responsive, and fast by default.",





  },





  {





    icon: Terminal,





    title: "Full-Stack Development",





    description:





      "End-to-end product development from database schema to deployed API to polished frontend.",





  },





  {





    icon: Code,





    title: "Design Systems",





    description:





      "Scalable component libraries with clear token structures, Storybook docs, and Figma handoff.",





  },





  {





    icon: Activity,





    title: "Performance Audits",





    description:





      "Core Web Vitals analysis, bundle optimization, and rendering strategy reviews for production apps.",





  },





];











const testimonials = [





  {





    quote:





      "Alex shipped our entire design system in six weeks. The quality and attention to detail were exceptional.",





    author: "Sarah Chen",





    role: "Head of Product, Luma",





    avatar: "https://media.licdn.com/dms/image/v2/D4E03AQGjE5KHtNTVUg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1726348449200?e=2147483647&v=beta&t=QsEtF3ZBHFreJv4dUXj5k_54HpBuVVnuXYVkqH4HEiM",





  },





  {





    quote:





      "Working with Alex felt like having a senior engineer and a designer in one. The Pulse dashboard transformed how we read data.",





    author: "Marcus Webb",





    role: "CTO, Stackline",





    avatar: "https://media.licdn.com/dms/image/v2/D5603AQHiO__VqpQUdw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1678486481013?e=2147483647&v=beta&t=QG1Jt2LVkSGbO12WKv9Iz5RNGPdtnNqloYSNBmEqdNk",





  },





  {





    quote:





      "Relay CMS cut our content team's publishing time in half. Alex understood our workflow before writing a single line.",





    author: "Priya Nair",





    role: "Editorial Director, Beacon",





    avatar: "http://yearsbuildingmaterials.com/cdn/shop/files/Years_Building_Materials_a9ad7db8-c2e6-4a2e-aeee-2d7f0469c399.png?v=1776452422",





  },





];











const stats = [





  { value: "5+", label: "Years building products" },





  { value: "30+", label: "Projects shipped" },





  { value: "12", label: "Happy clients" },





  { value: "99%", label: "Client satisfaction" },





];











// ─── Sub-components (inline) ─────────────────────────────────────────────────











function TagPill({ tag }: { tag: string }) {





  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/50 border border-white/8">
      {tag}
    </span>
  );





}











function ProjectCard({





  project,





  index,





}: {





  project: (typeof featuredProjects)[0];





  index: number;





}) {





  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl border border-white/8 bg-white/3 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-rose-500/30 hover:shadow-[0_1px_2px_rgba(0,0,0,0.2),0_16px_40px_-12px_rgba(168,85,247,0.15)] transition-all duration-300">
      {/* Image */}
      <div
        className="relative h-48 overflow-hidden bg-white/5">





        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          onError={(e) => {





            (e.currentTarget as HTMLImageElement).style.display = "none";





          }} />





        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />





        {project.featured && (





          <span
            className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 backdrop-blur-sm">





            <Star className="w-3 h-3" />





            Featured





          </span>





        )}





        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium bg-black/50 text-white/70 border border-white/10 backdrop-blur-sm">





          {project.stat}





        </span>





      </div>
      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-3">





        <h3
          className="font-space-grotesk font-semibold text-lg text-white tracking-tight">





          {project.title}





        </h3>





        <p
          className="text-sm text-white/50 leading-relaxed flex-1">





          {project.description}





        </p>





        <div className="flex flex-wrap gap-1.5 mt-1">





          {project.tags.map((tag) => (





            <TagPill key={tag} tag={tag} />





          ))}





        </div>





        <Link
          href={project.href}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors duration-200 mt-2 group/link">





          View project





          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />





        </Link>





      </div>
    </motion.div>
  );





}











// ─── Page ────────────────────────────────────────────────────────────────────











export default function HomePage() {





  const t = useTranslations();





  const shouldReduceMotion = useReducedMotion();











  const motionProps = (variants: typeof fadeInUp) =>





    shouldReduceMotion ? {} : { variants };











  return (
    <main
      className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-20">





        {/* Background glow */}





        <div
          className="absolute inset-0 overflow-hidden pointer-events-none">





          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[120px]" />





          <div
            className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-orange-600/8 blur-[80px]" />





          {/* Subtle grid */}





          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{





              backgroundImage:





                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",





              backgroundSize: "60px 60px",





            }} />





        </div>











        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto text-center">





          {/* Badge */}





          <motion.div {...motionProps(fadeIn)} className="mb-8">





            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/20 tracking-wide uppercase"
              style={{


                color: "#22c55e",


                backgroundColor: "#d946ef"


              }}>





              <Sparkles className="w-3.5 h-3.5" />





              {t("hero.badge")}





            </span>





          </motion.div>











          {/* Headline */}





          <motion.h1
            {...motionProps(fadeInUp)}
            className="font-space-grotesk text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance leading-[1.05] mb-6">





            {t("hero.headline1")}{" "}





            <span
              className="bg-gradient-to-r from-rose-400 via-violet-400 to-orange-400 bg-clip-text text-transparent">





              {t("hero.headline2")}





            </span>{" "}





            {t("hero.headline3")}





          </motion.h1>











          {/* Sub */}





          <motion.p
            {...motionProps(fadeInUp)}
            className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mx-auto mb-10 text-pretty">





            {t("hero.sub")}





          </motion.p>











          {/* CTAs */}





          <motion.div
            {...motionProps(fadeInUp)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">





            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-[0_0_24px_rgba(168,85,247,0.3)] hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500">





              {t("hero.cta_primary")}





              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />





            </Link>





            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-semibold text-sm border border-white/10 hover:border-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              style={{ backgroundColor: "#f97316" }}>





              {t("hero.cta_secondary")}





            </Link>





          </motion.div>











          {/* Social proof strip */}





          <motion.div
            {...motionProps(fadeIn)}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-white/30">





            <a
              href={BRAND.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white/60 transition-colors duration-200">





              <Github className="w-4 h-4" />





              GitHub





            </a>





            <span className="w-px h-4 bg-white/10" />





            <a
              href={BRAND.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white/60 transition-colors duration-200">





              <Twitter className="w-4 h-4" />





              Twitter





            </a>





            <span className="w-px h-4 bg-white/10" />





            <a
              href={BRAND.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white/60 transition-colors duration-200">





              <Linkedin className="w-4 h-4" />





              LinkedIn





            </a>





          </motion.div>





        </motion.div>











        {/* Scroll indicator */}





        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">





          <span
            className="text-xs text-white/20 tracking-widest uppercase">





            Scroll





          </span>





          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />





        </motion.div>





      </section>
      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section
        className="relative border-y border-white/5 bg-white/[0.02] py-14 px-6">





        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">





          {stats.map((stat, __atomicIdx) => (<motion.div
            key={stat.label}
            variants={scaleIn}
            className="flex flex-col items-center text-center gap-1">


            <span
              className="font-space-grotesk text-4xl font-bold bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent"
              style={__atomicIdx === 1 ? {
                backgroundColor: "#f97316"
              } : undefined}>





              {stat.value}





            </span>


            <span
              className="text-sm text-white/40">{stat.label}</span>


          </motion.div>))}





        </motion.div>





      </section>
      {/* ── Featured Projects ─────────────────────────────────────────────── */}
      <section id="projects" className="py-24 md:py-32 px-6">





        <div className="max-w-6xl mx-auto">





          {/* Header */}





          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14">





            <motion.p
              variants={fadeIn}
              className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-3">





              {t("projects.label")}





            </motion.p>





            <div
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">





              <motion.h2
                variants={fadeInUp}
                className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-tight text-balance">





                {t("projects.heading")}





              </motion.h2>





              <motion.div variants={fadeIn}>





                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/50 hover:text-white transition-colors duration-200 group">





                  {t("projects.view_all")}





                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />





                </Link>





              </motion.div>





            </div>





          </motion.div>











          {/* Grid */}





          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">





            {featuredProjects.map((project, i) => (





              <ProjectCard key={project.id} project={project} index={i} />





            ))}





          </motion.div>





        </div>





      </section>
      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section
        id="services"
        className="py-24 md:py-32 px-6 bg-white/[0.015] border-y border-white/5">





        <div className="max-w-6xl mx-auto">





          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">





            {/* Left: copy */}





            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}>





              <motion.p
                variants={fadeIn}
                className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-3">





                {t("services.label")}





              </motion.p>





              <motion.h2
                variants={fadeInUp}
                className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-tight text-balance mb-5">





                {t("services.heading")}





              </motion.h2>





              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-8 max-w-md">





                {t("services.sub")}





              </motion.p>





              <motion.div variants={fadeInUp}>





                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_28px_rgba(168,85,247,0.4)] transition-all duration-300">





                  {t("services.cta")}





                  <ArrowRight className="w-4 h-4" />





                </Link>





              </motion.div>





            </motion.div>











            {/* Right: service cards (2x2 bento) */}





            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4">





              {services.map((svc, __atomicIdx) => {





                const Icon = svc.icon;





                return (
                  <motion.div
                    key={svc.title}
                    variants={scaleIn}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl border border-white/8 bg-white/3 hover:border-rose-500/25 hover:bg-white/5 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.15),0_4px_16px_-4px_rgba(0,0,0,0.3)]">
                    <div
                      className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-4">





                      <Icon className="w-4.5 h-4.5 text-rose-400" />





                    </div>
                    <h3
                      className="font-space-grotesk font-semibold text-sm text-white mb-2">





                      {svc.title}





                    </h3>
                    <p
                      className="text-xs text-white/45 leading-relaxed">





                      {svc.description}





                    </p>
                  </motion.div>
                );





              })}





            </motion.div>





          </div>





        </div>





      </section>
      {/* ── Skills ───────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 md:py-32 px-6">





        <div className="max-w-6xl mx-auto">





          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14">





            <motion.p
              variants={fadeIn}
              className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-3">





              {t("skills.label")}





            </motion.p>





            <motion.h2
              variants={fadeInUp}
              className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-tight">





              {t("skills.heading")}





            </motion.h2>





          </motion.div>











          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-wrap justify-center gap-3">





            {skills.map((skill, __atomicIdx) => (<motion.div
              key={skill.name}
              variants={scaleIn}
              whileHover={{ scale: 1.06, y: -2 }}
              transition={{ duration: 0.2 }}
              className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/8 bg-white/3 hover:border-rose-500/30 hover:bg-rose-500/5 transition-all duration-200 cursor-default shadow-[0_1px_2px_rgba(0,0,0,0.1)]">


              <span
                className="w-1.5 h-1.5 rounded-full bg-rose-500/60 group-hover:bg-rose-400 transition-colors duration-200" />


              <span
                className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors duration-200">





                {skill.name}





              </span>


              <span
                className="text-xs text-white/25 group-hover:text-white/40 transition-colors duration-200">





                {skill.category}





              </span>


            </motion.div>))}





          </motion.div>





        </div>





      </section>
      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section
        id="testimonials"
        className="py-24 md:py-32 px-6 bg-white/[0.015] border-y border-white/5">





        <div className="max-w-6xl mx-auto">





          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14">





            <motion.p
              variants={fadeIn}
              className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-3">





              {t("testimonials.label")}





            </motion.p>





            <motion.h2
              variants={fadeInUp}
              className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-tight">





              {t("testimonials.heading")}





            </motion.h2>





          </motion.div>











          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6">





            {testimonials.map((t_item, i) => (





              <motion.div
                key={t_item.author}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`relative p-6 rounded-2xl border border-white/8 bg-white/3 shadow-[0_1px_2px_rgba(0,0,0,0.15),0_8px_24px_-8px_rgba(0,0,0,0.35)] hover:border-rose-500/25 transition-all duration-300 ${





                  i === 1 ? "md:mt-6" : ""





                }`}>





                {/* Quote mark */}





                <span
                  className="absolute top-5 right-5 text-4xl leading-none text-rose-500/20 font-serif select-none">





                  &ldquo;





                </span>





                <p
                  className="text-sm text-white/60 leading-relaxed mb-6 relative z-10">





                  {t_item.quote}





                </p>





                <div
                  className="flex items-center gap-3">





                  <img
                    src={t_item.avatar}
                    alt={t_item.author}
                    className="w-9 h-9 rounded-full object-cover border border-white/10 bg-white/5"
                    onError={(e) => {





                      const el = e.currentTarget as HTMLImageElement;





                      el.style.display = "none";





                    }} />





                  <div>





                    <p
                      className="text-sm font-semibold text-white">





                      {t_item.author}





                    </p>





                    <p
                      className="text-xs text-white/40">{t_item.role}</p>





                  </div>





                </div>





              </motion.div>





            ))}





          </motion.div>





        </div>





      </section>
      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 px-6">





        <div className="max-w-3xl mx-auto">





          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl border border-white/8 bg-white/3 p-10 md:p-16 text-center overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.2),0_24px_64px_-16px_rgba(0,0,0,0.5)]">





            {/* Glow */}





            <div className="absolute inset-0 pointer-events-none">





              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-600/12 blur-[80px]" />





            </div>











            <motion.p
              variants={fadeIn}
              className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4 relative z-10">





              {t("cta.label")}





            </motion.p>





            <motion.h2
              variants={fadeInUp}
              className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-tight text-balance mb-5 relative z-10">





              {t("cta.heading")}





            </motion.h2>





            <motion.p
              variants={fadeInUp}
              className="text-white/50 leading-relaxed mb-10 max-w-lg mx-auto relative z-10">





              {t("cta.sub")}





            </motion.p>











            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">





              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-[0_0_28px_rgba(168,85,247,0.35)] hover:shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-all duration-300">





                <Mail className="w-4 h-4" />





                {t("cta.button")}





                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />





              </Link>





              <a
                href={BRAND.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-semibold text-sm border border-white/10 hover:border-white/20 transition-all duration-300">





                <Github className="w-4 h-4" />





                {t("cta.github")}





                <ExternalLink className="w-3.5 h-3.5 opacity-50" />





              </a>





            </motion.div>











            {/* Checklist */}





            <motion.ul
              variants={staggerContainer}
              className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 relative z-10">





              {[





                t("cta.check1"),





                t("cta.check2"),





                t("cta.check3"),





              ].map((item, __atomicIdx) => (<motion.li
                key={item}
                variants={fadeIn}
                className="inline-flex items-center gap-1.5 text-xs text-white/40">


                <Check className="w-3.5 h-3.5 text-rose-400" />


                {item}


              </motion.li>))}





            </motion.ul>





          </motion.div>





        </div>





      </section>
    </main>
  );





}