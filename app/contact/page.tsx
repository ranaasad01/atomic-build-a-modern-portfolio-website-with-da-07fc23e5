"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Briefcase as Linkedin, Code2 as Github, Send, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { BRAND } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, slideInLeft, slideInRight, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

const contactCards = [
  {
    id: "email",
    icon: Mail,
    label: "Email",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    description: "Best for project inquiries and collaboration",
    glowColor: "rgba(168,85,247,0.3)",
    accentClass: "from-rose-500 to-orange-500",
  },
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/alexmercer",
    href: BRAND.linkedin,
    description: "Connect professionally and see my work history",
    glowColor: "rgba(99,102,241,0.3)",
    accentClass: "from-orange-500 to-blue-500",
  },
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    value: "github.com/alexmercer",
    href: BRAND.github,
    description: "Browse open source projects and contributions",
    glowColor: "rgba(139,92,246,0.3)",
    accentClass: "from-violet-500 to-rose-500",
  },
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    else if (form.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(form.email)) newErrors.email = "Please enter a valid email address";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 20) newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  const handleReset = () => {
    setStatus("idle");
    setErrors({});
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24 pb-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-500/6 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-rose-500/40 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Page header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-20"
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-rose-500/20 bg-rose-500/8 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            <span className="text-xs font-medium text-rose-300 tracking-wide uppercase">
              {t("contact.badge")}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-space-grotesk text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 text-balance"
          >
            {t("contact.heading.line1")}{" "}
            <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              {t("contact.heading.accent")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg leading-relaxed max-w-xl mx-auto text-pretty"
          >
            {t("contact.subheading")}
          </motion.p>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — contact info cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-5"
          >
            <motion.div variants={slideInLeft} className="mb-2">
              <h2 className="font-space-grotesk text-xl font-semibold text-white mb-2">
                {t("contact.info.heading")}
              </h2>
              <p className="text-white/40 text-sm leading-relaxed">
                {t("contact.info.subtext")}
              </p>
            </motion.div>

            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.id}
                  href={card.href}
                  target={card.id !== "email" ? "_blank" : undefined}
                  rel={card.id !== "email" ? "noopener noreferrer" : undefined}
                  variants={fadeInUp}
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="group relative flex items-start gap-4 p-5 rounded-2xl border border-white/6 bg-white/3 backdrop-blur-sm hover:border-rose-500/30 hover:bg-white/5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  style={{
                    boxShadow: "0 1px 2px rgba(0,0,0,0.2), 0 8px 24px -8px rgba(0,0,0,0.3)",
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      boxShadow: `0 0 32px ${card.glowColor}`,
                    }}
                  />

                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${card.accentClass} flex items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.25)] group-hover:shadow-[0_0_24px_rgba(168,85,247,0.4)] transition-shadow duration-300`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-0.5">
                      {card.label}
                    </p>
                    <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200 truncate">
                      {card.value}
                    </p>
                    <p className="text-xs text-white/35 mt-1 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-rose-400 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0 mt-1" />
                </motion.a>
              );
            })}

            {/* Availability badge */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-emerald-500/15 bg-emerald-500/5 mt-2"
            >
              <span className="relative flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block" />
                <span className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-60" />
              </span>
              <div>
                <p className="text-sm font-medium text-emerald-300">
                  {t("contact.availability.status")}
                </p>
                <p className="text-xs text-white/35 mt-0.5">
                  {t("contact.availability.detail")}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
            <div
              className="relative rounded-2xl border border-white/6 bg-white/3 backdrop-blur-sm p-8"
              style={{
                boxShadow: "0 1px 2px rgba(0,0,0,0.2), 0 16px 48px -12px rgba(0,0,0,0.4)",
              }}
            >
              {/* Card glow */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-rose-500/10 via-transparent to-orange-500/10 pointer-events-none" />

              {status === "success" ? (
                <motion.div
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center justify-center text-center py-12 gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-space-grotesk text-xl font-semibold text-white mb-2">
                      {t("contact.form.success.heading")}
                    </h3>
                    <p className="text-white/45 text-sm leading-relaxed max-w-xs">
                      {t("contact.form.success.body")}
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-2 px-5 py-2.5 text-sm font-medium text-rose-300 border border-rose-500/25 rounded-xl hover:bg-rose-500/10 hover:border-rose-500/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    {t("contact.form.success.reset")}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative z-10 flex flex-col gap-6">
                  <div>
                    <h2 className="font-space-grotesk text-xl font-semibold text-white mb-1">
                      {t("contact.form.heading")}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {t("contact.form.subtext")}
                    </p>
                  </div>

                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-white/40">
                      {t("contact.form.name.label")}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t("contact.form.name.placeholder")}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/40 transition-all duration-200 ${
                        errors.name
                          ? "border-red-500/40 bg-red-500/5"
                          : "border-white/8 hover:border-white/15"
                      }`}
                    />
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.name}
                      </motion.p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-white/40">
                      {t("contact.form.email.label")}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t("contact.form.email.placeholder")}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/40 transition-all duration-200 ${
                        errors.email
                          ? "border-red-500/40 bg-red-500/5"
                          : "border-white/8 hover:border-white/15"
                      }`}
                    />
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-white/40">
                      {t("contact.form.message.label")}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t("contact.form.message.placeholder")}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/40 transition-all duration-200 resize-none leading-relaxed ${
                        errors.message
                          ? "border-red-500/40 bg-red-500/5"
                          : "border-white/8 hover:border-white/15"
                      }`}
                    />
                    <div className="flex items-start justify-between gap-2">
                      {errors.message ? (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.message}
                        </motion.p>
                      ) : (
                        <span />
                      )}
                      <span className={`text-xs flex-shrink-0 tabular-nums ${form.message.length < 20 && form.message.length > 0 ? "text-amber-400/70" : "text-white/20"}`}>
                        {form.message.length} / 20 min
                      </span>
                    </div>
                  </div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={status !== "loading" ? { scale: 1.02 } : {}}
                    whileTap={status !== "loading" ? { scale: 0.98 } : {}}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="relative w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_24px_rgba(168,85,247,0.3)] hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] overflow-hidden"
                  >
                    {status === "loading" ? (
                      <>
                        <svg
                          className="w-4 h-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                          />
                        </svg>
                        <span>{t("contact.form.submit.sending")}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t("contact.form.submit.idle")}</span>
                      </>
                    )}

                    {/* Shimmer on hover */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  </motion.button>

                  <p className="text-center text-xs text-white/25 leading-relaxed">
                    {t("contact.form.privacy")}
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}