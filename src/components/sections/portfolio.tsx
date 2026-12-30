"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

const projects = [
  {
    id: 1,
    title: "SkillSphere Learning Platform",
    category: "SaaS Platform",
    desc: "End-to-end learning platform combining curated video curricula, timed assessments, real-time Socket.IO instructor mentorship, and Gemini AI course authoring.",
    image: "/assets/aistudio/Gemini_Generated_Image_14b6eebe6cc9f69c_a34e8f21.png",
    alt: "SkillSphere Learning Platform shown on desktop and laptop displaying AI-structured course authoring and learner studio interfaces",
    tech: ["Next.js", "Socket.IO", "Gemini AI"],
    color: "#0052cc",
  },
  {
    id: 2,
    title: "MediCare+ Healthcare Suite",
    category: "Enterprise Software",
    desc: "Unified clinical platform connecting specialist booking, double-booking prevention, real-time telemedicine chat, electronic prescriptions, and automated billing.",
    image: "/assets/aistudio/Gemini_Generated_Image_d5f6e2fdea82749b_ca3143ea.png",
    alt: "MediCare+ Healthcare Suite shown across desktop, laptop, and mobile displaying patient booking and clinical workflow screens",
    tech: ["TypeScript", "NestJS", "AWS"],
    color: "#0046d5",
  },
  {
    id: 3,
    title: "EstateEase Real Estate Platform",
    category: "Web Application",
    desc: "Modern property marketplace featuring filtered home search, architectural listing cards, interactive neighborhood maps, and mobile-ready viewing discovery.",
    image: "/images/portfolio/estateease.webp",
    alt: "EstateEase Real Estate Platform displayed on a laptop and smartphone on a travertine desk showing property listings and map search",
    tech: ["Next.js", "PostgreSQL", "Maps API"],
    color: "#0046d5",
  },
  {
    id: 4,
    title: "Cloud ERP System",
    category: "SaaS Platform",
    desc: "Enterprise resource planning suite with multi-tenant architecture, project Gantt pipelines, live KPI tiles, and team resource allocation tracking.",
    image: "/images/portfolio/erp.webp",
    alt: "Cloud ERP System shown on an ultrawide aluminum monitor displaying project pipeline Gantt charts, KPIs, and resource allocation",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    color: "#0052cc",
  },
  {
    id: 5,
    title: "FinTech Platform",
    category: "Web Application",
    desc: "Secure digital banking platform with portfolio performance curves, transaction ledgers, savings tracking, and instant mobile money transfers.",
    image: "/images/portfolio/fintech.webp",
    alt: "FinTech digital banking platform displayed on a laptop and floating smartphone over a deep navy backdrop showing balances and cashflow charts",
    tech: ["React", "Express", "MongoDB"],
    color: "#0052cc",
  },
  {
    id: 6,
    title: "E-Commerce Storefront",
    category: "Mobile First",
    desc: "Minimalist online storefront featuring responsive product catalogs, slide-out shopping bag management, and streamlined mobile checkout.",
    image: "/images/portfolio/ecommerce.webp",
    alt: "Minimalist E-Commerce storefront displayed on a tablet and smartphone flat-lay showing home-goods catalog cards and secure mobile checkout",
    tech: ["Next.js", "Stripe", "Redis"],
    color: "#0052cc",
  },
];

const categories = ["All", "SaaS Platform", "Web Application", "Enterprise Software", "Mobile First"];

export function Portfolio() {
  const [filter, setFilter] = React.useState("All");

  const filtered = projects.filter((p) => filter === "All" || p.category === filter);

  const handleProjectInquiry = (title: string) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(
        new CustomEvent("softvarse:prefill-contact", {
          detail: {
            subject: `Similar project to ${title}`,
            message: `Hi Softvarse team, I saw your "${title}" project in the portfolio and would like to discuss building something similar.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="portfolio"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto bg-white/40"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] blur-[130px]"
          style={{ background: "rgba(0,119,255,0.08)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Our Work
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-4 sm:mb-5 text-balance"
            style={{ color: "#0d1f5c" }}
          >
            Featured <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg mb-8 sm:mb-10 text-slate-600 font-medium">
            Product showcases spanning EdTech, healthcare, real estate, enterprise ERP, fintech, and e-commerce.
          </p>

          {/* Interactive category filter controls */}
          <div
            role="group"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap justify-center gap-2 sm:gap-3"
          >
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  aria-pressed={isActive}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "text-white shadow-md border border-blue-500/40"
                      : "bg-white/90 text-slate-700 border border-blue-500/20 hover:border-blue-400 hover:text-[#0046d5]"
                  }`}
                  style={
                    isActive
                      ? { background: "linear-gradient(135deg, #0052cc, #0046d5)" }
                      : undefined
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence initial={false}>
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <TiltCard maxTilt={5} scale={1.01} className="h-full rounded-2xl">
                  <div
                    className="group relative rounded-2xl overflow-hidden h-full flex flex-col justify-between bg-white border border-blue-500/15"
                    style={{ boxShadow: "0 12px 30px rgba(0,70,213,0.08)" }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f5f0]">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-5 sm:p-6 bg-white flex-1 flex flex-col justify-between">
                      <div>
                        <span
                          className="text-xs font-bold tracking-wider mb-1.5 block"
                          style={{ color: project.color }}
                        >
                          {project.category}
                        </span>
                        <h3
                          className="text-xl font-bold font-heading mb-2"
                          style={{ color: "#0d1f5c" }}
                        >
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium leading-relaxed mb-4 text-slate-600">
                          {project.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                        <p className="text-xs font-semibold text-slate-600">
                          {project.tech.join(" · ")}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleProjectInquiry(project.title)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0052cc] hover:text-[#003399] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Discuss Similar
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
