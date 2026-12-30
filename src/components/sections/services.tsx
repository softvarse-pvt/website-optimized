"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Layout,
  Server,
  Database,
  ShoppingCart,
  Smartphone,
  Paintbrush,
  Code,
  Wrench,
  Search,
  Cloud,
  Lock,
  Bot,
  Rocket,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

type ServiceCategory = "all" | "ai-cloud" | "engineering" | "enterprise" | "design-security";

interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  href?: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; "aria-hidden"?: boolean }>;
  desc: string;
  bullets: string[];
  color: string;
}

const categories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "ai-cloud", label: "AI & Cloud Solutions" },
  { id: "engineering", label: "Product Engineering & MVPs" },
  { id: "enterprise", label: "Enterprise Systems (SaaS, CRM, ERP)" },
  { id: "design-security", label: "UI/UX, Security & Support" },
];

const services: ServiceItem[] = [
  {
    id: "ai-agents",
    category: "ai-cloud",
    title: "AI & Automation Solutions",
    href: "/services/ai-development-and-automation",
    icon: Bot,
    desc: "Intelligent autonomous agents, LLM integrations, and custom workflow automations that eliminate manual overhead.",
    bullets: ["Custom AI Chatbots & Voicebots", "RAG & Knowledge Base Search", "Workflow Process Automation"],
    color: "from-[#00c8ff]/15 to-[#0077ff]/5",
  },
  {
    id: "saas",
    category: "ai-cloud",
    title: "SaaS Platforms & Cloud Architecture",
    href: "/services/saas-development",
    icon: Cloud,
    desc: "Multi-tenant cloud architectures engineered for high availability, auto-scaling, and global subscription delivery.",
    bullets: ["Multi-tenant Database Design", "Stripe & Razorpay Subscriptions", "AWS & Cloud Infrastructure"],
    color: "from-[#0077ff]/15 to-[#0d1f5c]/5",
  },
  {
    id: "api",
    category: "ai-cloud",
    title: "API & Microservices Architecture",
    href: "/services/custom-software-development",
    icon: Code,
    desc: "High-throughput RESTful and GraphQL APIs connecting complex third-party tools, legacy backends, and frontend clients.",
    bullets: ["Scalable Microservices", "Third-Party Webhook Sync", "Rate Limiting & Auth Gateways"],
    color: "from-[#00aaff]/15 to-[#0046d5]/5",
  },
  {
    id: "fullstack",
    category: "engineering",
    title: "Full-Stack Web Development",
    href: "/services/web-application-development",
    icon: Server,
    desc: "Modern, high-velocity engineering using Next.js, React, Node.js, and TypeScript for rapid performance.",
    bullets: ["SSR & Turbopack Optimization", "Modular Codebase Standards", "Zero-Lag User Interactions"],
    color: "from-[#00c8ff]/15 to-[#0077ff]/5",
  },
  {
    id: "mvp",
    category: "engineering",
    title: "Startup MVP Development",
    href: "/services/custom-software-development",
    icon: Rocket,
    desc: "Rapid concept-to-launch product development tailored for early-stage founders to validate and raise funding.",
    bullets: ["Launch-Ready in 4-6 Weeks", "Core Feature Validation", "Investor-Grade Architecture"],
    color: "from-[#0046d5]/15 to-[#00c8ff]/5",
  },
  {
    id: "pwa",
    category: "engineering",
    title: "Mobile & Progressive Web Apps",
    href: "/services/mobile-app-development",
    icon: Smartphone,
    desc: "App-like experiences running natively or in the browser with offline caching, push notifications, and smooth responsiveness.",
    bullets: ["Cross-Platform Compatibility", "Offline Capability & Caching", "Fast Loading on Mobile"],
    color: "from-[#0077ff]/15 to-[#0d1f5c]/5",
  },
  {
    id: "dynamic",
    category: "engineering",
    title: "Dynamic Websites & Portals",
    href: "/services/web-application-development",
    icon: Layout,
    desc: "Interactive, content-driven websites backed by headless CMS integrations, granular user permissions, and custom search.",
    bullets: ["Headless CMS Architecture", "Dynamic Routing & Filtering", "High-Converting Page UX"],
    color: "from-[#00aaff]/15 to-[#0046d5]/5",
  },
  {
    id: "crm",
    category: "enterprise",
    title: "Custom CRM Systems",
    href: "/services/crm-and-erp-development",
    icon: Database,
    desc: "Tailored customer relationship platforms custom-fit to your sales pipelines, communication logs, and customer lifecycles.",
    bullets: ["Automated Lead Pipelines", "Activity & Deal Tracking", "Omnichannel Messaging Sync"],
    color: "from-[#0077ff]/15 to-[#0d1f5c]/5",
  },
  {
    id: "erp",
    category: "enterprise",
    title: "Enterprise ERP Software",
    href: "/services/crm-and-erp-development",
    icon: Cpu,
    desc: "Centralized resource management unifying finance, inventory, human resources, and operations into a single pane of glass.",
    bullets: ["Role-Based Access Control", "Automated Billing & Invoicing", "Real-Time Operational Audits"],
    color: "from-[#0046d5]/15 to-[#00aaff]/5",
  },
  {
    id: "ecommerce",
    category: "enterprise",
    title: "E-Commerce & Marketplaces",
    href: "/services/ecommerce-development",
    icon: ShoppingCart,
    desc: "B2B and B2C custom storefronts, multi-vendor marketplaces, and secure checkout funnels optimized for maximum conversion.",
    bullets: ["Custom Checkout Flows", "Inventory & Order Sync", "Multi-Currency & Tax Engine"],
    color: "from-[#00c8ff]/15 to-[#0046d5]/5",
  },
  {
    id: "dashboards",
    category: "enterprise",
    title: "BI & Admin Dashboards",
    href: "/services/custom-software-development",
    icon: Globe,
    desc: "Comprehensive executive analytics dashboards with real-time charts, predictive insights, and deep data drill-downs.",
    bullets: ["Interactive Visualizations", "Role Permission Presets", "Real-Time WebSocket Feeds"],
    color: "from-[#00aaff]/15 to-[#0077ff]/5",
  },
  {
    id: "uiux",
    category: "design-security",
    title: "UI/UX & Design Systems",
    href: "/services/ui-ux-design",
    icon: Paintbrush,
    desc: "Human-centered, conversion-focused user interfaces crafted in Figma with scalable design tokens and interactive prototypes.",
    bullets: ["User Journey Mapping", "Component Design Systems", "Interactive Figma Prototypes"],
    color: "from-[#0046d5]/15 to-[#00aaff]/5",
  },
  {
    id: "security",
    category: "design-security",
    title: "Secure Architecture & Audits",
    icon: Lock,
    desc: "Enterprise-grade defensive engineering, OWASP compliance, data encryption at rest and in transit, and vulnerability audits.",
    bullets: ["OWASP Security Standards", "JWT & OAuth2 Protocols", "Encrypted Data Transmission"],
    color: "from-[#0077ff]/15 to-[#0d1f5c]/5",
  },
  {
    id: "maintenance",
    category: "design-security",
    title: "24/7 SLA & Maintenance",
    icon: Wrench,
    desc: "Proactive uptime monitoring, security patching, version upgrades, and dedicated ongoing engineering support.",
    bullets: ["Guaranteed SLA Response", "Performance Optimization", "Security & Framework Patches"],
    color: "from-[#00c8ff]/15 to-[#0046d5]/5",
  },
  {
    id: "seo",
    category: "design-security",
    title: "Technical SEO & Speed Optimization",
    icon: Search,
    desc: "Engineered for 95+ Core Web Vitals, semantic schema structured data, clean indexing, and high organic ranking.",
    bullets: ["Core Web Vitals 95+", "Schema.org Rich Snippets", "High Crawl Efficiency"],
    color: "from-[#00aaff]/15 to-[#0077ff]/5",
  },
];

export function Services() {
  const [selectedCategory, setSelectedCategory] = React.useState<ServiceCategory>("all");

  const filteredServices = React.useMemo(() => {
    if (selectedCategory === "all") return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const handleServiceSelect = (title: string) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(
        new CustomEvent("softvarse:prefill-contact", {
          detail: {
            subject: `Inquiry: ${title}`,
            message: `Hi Softvarse team, I'd like to discuss your "${title}" service for our business.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="services"
      aria-label="Software development and digital innovation services offered by Softvarse Solutions"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto bg-white/40"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] blur-[120px]"
          style={{ background: "rgba(0,119,255,0.08)" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Our Capabilities
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-5"
            style={{ color: "#0d1f5c" }}
          >
            Full-Cycle <span className="gradient-text">Software &amp; Digital Solutions</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg leading-relaxed text-slate-600 font-medium">
            From autonomous AI agents and startup MVPs to mission-critical SaaS platforms, custom CRMs, and enterprise ERP architectures — we engineer digital products built to scale.
          </p>
        </div>

        {/* Category Pills Filter */}
        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
        >
          {categories.map((cat) => {
            const isActive = cat.id === selectedCategory;
            return (
              <button
                type="button"
                key={cat.id}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-white shadow-md"
                    : "text-slate-700 hover:text-[#0046d5] bg-white/90 hover:bg-white border border-slate-200/90"
                }`}
                style={
                  isActive
                    ? {
                        background: "linear-gradient(135deg, #0052cc 0%, #0046d5 100%)",
                        boxShadow: "0 4px 16px rgba(0, 82, 204, 0.25)",
                      }
                    : undefined
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence>
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <TiltCard maxTilt={6} scale={1.01} className="h-full rounded-2xl">
                    <div className="glossy-service-card rounded-2xl p-6 h-full flex flex-col justify-between group transition-colors duration-300 hover:border-blue-400">
                      <div>
                        <div
                          style={{ transform: "translateZ(26px)" }}
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} glossy-icon flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                        >
                          <Icon className="w-6 h-6 text-[#0052cc]" aria-hidden={true} />
                        </div>

                        <h3
                          style={{ color: "#0d1f5c", transform: "translateZ(20px)" }}
                          className="text-lg font-bold font-heading mb-2.5 transition-colors group-hover:text-[#0046d5]"
                        >
                          {service.href ? (
                            <Link href={service.href} className="hover:underline underline-offset-4">
                              {service.title}
                            </Link>
                          ) : (
                            service.title
                          )}
                        </h3>

                        <p
                          style={{ transform: "translateZ(10px)" }}
                          className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium mb-4"
                        >
                          {service.desc}
                        </p>

                        <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100">
                          {service.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0052cc] shrink-0" aria-hidden="true" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        {service.href ? (
                          <Link
                            href={service.href}
                            className="text-xs font-bold text-[#0052cc] hover:text-[#003399] inline-flex items-center gap-1"
                          >
                            Learn More
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                          </Link>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={() => handleServiceSelect(service.title)}
                          className="text-xs font-bold text-slate-700 hover:text-[#0046d5] transition-colors cursor-pointer"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 font-medium mb-6 text-base sm:text-lg">
            Have a custom architecture or enterprise scope?{" "}
            <span className="text-[#0046d5] font-bold">
              We design and engineer bespoke solutions.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#contact"
              id="services-cta-btn"
              className="glossy-btn px-9 py-4 rounded-full text-base font-bold text-white inline-flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Book Technical Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="outline-btn px-8 py-4 rounded-full text-base font-bold inline-flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              View All Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
