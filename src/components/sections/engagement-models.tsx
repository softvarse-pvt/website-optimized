"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileCheck2,
  Users2,
  Clock,
  UserPlus,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Lock,
  Headphones,
  CalendarCheck2,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

const models = [
  {
    id: "fixed",
    name: "Fixed Price Model",
    tagline: "Predictable, milestone-based delivery with zero surprises",
    icon: FileCheck2,
    badge: "Best for Defined MVPs",
    overview:
      "Ideal for startups and businesses with a well-defined project scope, clear technical specifications, and a predetermined budget. We define timeline milestones and deliverables upfront, ensuring guaranteed cost predictability.",
    benefits: [
      "Fixed budget & transparent milestone-based payments",
      "Guaranteed delivery timeline with defined sprint deliverables",
      "Detailed project requirement specification (SRS) documented",
      "Zero hidden overheads or surprise scope additions",
      "Comprehensive QA, deployment & post-launch warranty included",
    ],
    bestFor: "MVPs, Website revamps, Fixed feature platforms, and POCs",
    timeline: "2 to 8 Weeks",
    billing: "Milestone-driven payments",
  },
  {
    id: "dedicated",
    name: "Dedicated Team (DDC)",
    tagline: "An exclusive, full-cycle engineering team tailored to your roadmap",
    icon: Users2,
    badge: "Most Popular for Scaling",
    overview:
      "A dedicated squad of senior software engineers, UI/UX designers, and a Scrum master working exclusively on your product. You retain direct management over the backlog and technical direction while we handle infrastructure, HR, and delivery.",
    benefits: [
      "100% exclusive focus on your company's product roadmap",
      "Direct daily communication via Slack, Zoom & Jira",
      "Easily scale team size up or down with 2-week notice",
      "Deep domain alignment and continuous institutional knowledge",
      "Dedicated tech lead & QA specialist for architectural excellence",
    ],
    bestFor: "Fast-growing startups, SaaS platforms, and long-term enterprise software",
    timeline: "Ongoing / 3+ Months",
    billing: "Predictable monthly retainer",
  },
  {
    id: "time-material",
    name: "Time & Material (T&M)",
    tagline: "Maximum agility for evolving scopes and continuous iteration",
    icon: Clock,
    badge: "Best for Agile Evolution",
    overview:
      "Perfect for complex platforms where specifications evolve continuously based on user feedback and changing market conditions. Pay only for the actual developer hours and computational resources utilized in each sprint.",
    benefits: [
      "Dynamic scope prioritization with bi-weekly sprint planning",
      "Total flexibility to pivot features without contract renegotiation",
      "Detailed timesheet reports and transparent task tracking",
      "Optimized resource allocation — pay only for hours logged",
      "Ideal for iterative product discovery and multi-phase launches",
    ],
    bestFor: "Complex software, dynamic enterprise solutions, and continuous feature expansion",
    timeline: "Flexible by sprint",
    billing: "Hourly / bi-weekly invoices",
  },
  {
    id: "augmentation",
    name: "Staff Augmentation",
    tagline: "Pre-vetted senior talent onboarded to your team within 48 hours",
    icon: UserPlus,
    badge: "Fastest Ramp-Up",
    overview:
      "Need to quickly bridge a specific technical skill gap in React, Node.js, Next.js, Cloud, or AI? Integrate pre-vetted, top-tier Softvarse developers directly into your existing in-house engineering team seamlessly.",
    benefits: [
      "Immediate onboarding of senior vetted tech specialists in 48 hours",
      "Zero recruiting fees, payroll overhead, or administrative burdens",
      "Works directly under your internal CTO or engineering leads",
      "Seamless integration with your existing git repos and CI/CD pipelines",
      "Flexible short-term or long-term contract durations",
    ],
    bestFor: "Accelerating deadlines, plugging niche skill gaps, and scaling dev velocity",
    timeline: "On-demand (1 month to 1 year+)",
    billing: "Flexible monthly rate per developer",
  },
];

const guarantees = [
  {
    icon: Lock,
    title: "100% IP & Code Ownership",
    desc: "Complete source code, design assets, and intellectual property transfer upon final delivery.",
  },
  {
    icon: ShieldCheck,
    title: "NDA on Day 1",
    desc: "Strict non-disclosure confidentiality agreements executed before any project discussion.",
  },
  {
    icon: CalendarCheck2,
    title: "99% On-Time Delivery",
    desc: "Rigorous agile sprint cadences and transparent milestone checkpoints to avoid delays.",
  },
  {
    icon: Headphones,
    title: "Dedicated Post-Launch SLA",
    desc: "Free 30-day post-release warranty, proactive bug resolution, and continuous support packages.",
  },
];

export function EngagementModels() {
  const [activeModel, setActiveModel] = React.useState(models[0].id);

  const current = models.find((m) => m.id === activeModel) || models[0];

  const handleSelectModel = (modelName: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(
        new CustomEvent("softvarse:prefill-contact", {
          detail: {
            subject: `${modelName} Inquiry`,
            message: `Hi Softvarse team, I am interested in exploring your "${modelName}" for our project. Let's schedule a consultation.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="engagement-models"
      aria-label="Client Engagement and Working Models"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto"
      style={{
        background: "linear-gradient(180deg, rgba(240,246,255,0.4) 0%, rgba(255,255,255,0.95) 100%)",
      }}
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/3 right-1/4 w-[600px] h-[600px] blur-[130px]"
          style={{ background: "rgba(0,119,255,0.08)" }}
        />
        <div
          className="water-blob-2 hidden md:block absolute bottom-1/4 left-1/4 w-[500px] h-[500px] blur-[120px]"
          style={{ background: "rgba(0,200,255,0.07)" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              How We Work
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-5"
            style={{ color: "#0d1f5c" }}
          >
            Flexible <span className="gradient-text">Engagement Models</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg leading-relaxed text-slate-600 font-medium">
            Whether you need a full turnkey product built from scratch, dedicated developers to scale your engineering team, or agile sprint flexibility, we offer tailored engagement models designed to meet your business goals.
          </p>
        </div>

        {/* Tab Buttons */}
        <div
          role="tablist"
          aria-label="Engagement models"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 max-w-4xl mx-auto"
        >
          {models.map((m) => {
            const Icon = m.icon;
            const isActive = m.id === activeModel;
            return (
              <button
                type="button"
                role="tab"
                id={`model-tab-${m.id}`}
                aria-selected={isActive}
                aria-controls={`model-panel-${m.id}`}
                key={m.id}
                onClick={() => setActiveModel(m.id)}
                className={`flex items-center gap-2 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-white shadow-lg"
                    : "text-slate-700 hover:text-[#0046d5] bg-white/90 hover:bg-white border border-slate-200/90"
                }`}
                style={
                  isActive
                    ? {
                        background: "linear-gradient(135deg, #0052cc 0%, #0046d5 100%)",
                        boxShadow: "0 8px 24px rgba(0, 82, 204, 0.25)",
                      }
                    : undefined
                }
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-[#0052cc]"}`}
                  aria-hidden="true"
                />
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Model Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            id={`model-panel-${current.id}`}
            aria-labelledby={`model-tab-${current.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto rounded-3xl p-5 sm:p-8 lg:p-10 mb-12 sm:mb-16 relative overflow-hidden bg-white border border-blue-500/20"
            style={{
              boxShadow: "0 20px 60px rgba(0, 70, 213, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1)",
            }}
          >
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-blue-50 border border-blue-200/80">
                    <current.icon className="w-6 h-6 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-1 bg-blue-50 text-[#0052cc]">
                      {current.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading" style={{ color: "#0d1f5c" }}>
                      {current.name}
                    </h3>
                  </div>
                </div>

                <p className="text-base text-slate-600 font-medium leading-relaxed">
                  {current.overview}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-0.5">
                      Typical Timeline
                    </span>
                    <span className="text-sm font-extrabold" style={{ color: "#0d1f5c" }}>
                      {current.timeline}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-0.5">
                      Billing Structure
                    </span>
                    <span className="text-sm font-extrabold" style={{ color: "#0d1f5c" }}>
                      {current.billing}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                    Best Suited For
                  </span>
                  <p className="text-sm font-semibold text-slate-700">{current.bestFor}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectModel(current.name)}
                  className="glossy-btn px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white w-full sm:w-auto inline-flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Choose {current.name}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </button>
              </div>

              <div
                className="w-full lg:w-[420px] rounded-2xl p-6 sm:p-7 shrink-0 space-y-4 border border-blue-500/15"
                style={{ background: "linear-gradient(145deg, #f8fbff 0%, #f0f6ff 100%)" }}
              >
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-600">
                  What You Get With This Model
                </h4>

                <ul className="space-y-3.5">
                  {current.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-blue-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0052cc]" aria-hidden="true" />
                      </div>
                      <span className="text-sm text-slate-700 font-medium leading-snug">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-200/80">
                  <p className="text-xs text-slate-600 font-medium">
                    Need a custom hybrid model? We adapt to your exact workflow requirements.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Enterprise Security & Trust Guarantee Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="h-full">
                <TiltCard maxTilt={8} scale={1.02} className="h-full rounded-2xl">
                  <div className="p-6 rounded-2xl group transition-colors duration-300 hover:border-blue-300 h-full flex flex-col justify-between bg-white/95 border border-blue-500/15 shadow-xs">
                    <div>
                      <div
                        style={{ transform: "translateZ(24px)" }}
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 bg-blue-50 border border-blue-200/80"
                      >
                        <Icon className="w-6 h-6 text-[#0052cc]" aria-hidden="true" />
                      </div>
                      <h3
                        style={{ color: "#0d1f5c", transform: "translateZ(18px)" }}
                        className="text-base font-extrabold mb-1.5"
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{ transform: "translateZ(10px)" }}
                        className="text-xs text-slate-600 font-medium leading-relaxed"
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
