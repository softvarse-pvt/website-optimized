"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Landmark,
  Truck,
  Home,
  Rocket,
  ShoppingCart,
  BookOpen,
  Factory,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

interface IndustryData {
  id: string;
  name: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; "aria-hidden"?: boolean }>;
  solutions: string[];
  highlight: string;
}

const industries: IndustryData[] = [
  {
    id: "healthcare",
    name: "Healthcare & Telehealth",
    tagline: "HIPAA-compliant medical portals, telemedicine & patient management",
    icon: Stethoscope,
    solutions: [
      "Telemedicine & Video Consultation Portals",
      "EHR/EMR Patient Management Systems",
      "Doctor Appointment & Prescription Engines",
      "Pharmacy & Laboratory Inventory ERP",
    ],
    highlight: "Encrypted data pipelines compliant with medical privacy standards.",
  },
  {
    id: "finance",
    name: "FinTech & Banking",
    tagline: "Secure digital transactions, payment gateways & financial analytics",
    icon: Landmark,
    solutions: [
      "Custom Digital Wallets & Payment Gateways",
      "Automated Invoicing & Accounting Software",
      "Loan Processing & KYC Onboarding Workflows",
      "Real-Time Fraud Detection & Audit Trails",
    ],
    highlight: "Zero-compromise security architecture with PCI-DSS compliance.",
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    tagline: "End-to-end fleet tracking, route optimization & dispatch ERP",
    icon: Truck,
    solutions: [
      "Real-Time GPS Fleet & Driver Tracking",
      "Warehouse & Inventory Management Systems",
      "Automated Dispatch & Route Optimization",
      "Freight Quotation & Order Tracking Portals",
    ],
    highlight: "Live telemetry integrations and automated dispatch synchronization.",
  },
  {
    id: "realestate",
    name: "Real Estate & PropTech",
    tagline: "Interactive property portals, virtual tours & broker CRM",
    icon: Home,
    solutions: [
      "MLS Property Listing & Search Portals",
      "Broker & Lead Pipeline CRM Systems",
      "Interactive 3D Floorplans & Virtual Tours",
      "Digital Tenant Agreement & Rent Collection",
    ],
    highlight: "High-speed geolocation search and automated lead distribution.",
  },
  {
    id: "startups",
    name: "Startups & SaaS",
    tagline: "Rapid MVP prototyping, subscription billing & scalable backends",
    icon: Rocket,
    solutions: [
      "4-Week Fast-Track MVP Development",
      "Multi-Tenant SaaS Architectures",
      "Stripe/Razorpay Billing & Subscriptions",
      "Interactive Product Analytics & Dashboards",
    ],
    highlight: "Investor-ready architectures engineered for rapid iteration and venture scale.",
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    tagline: "Headless omnichannel commerce, multi-vendor & inventory sync",
    icon: ShoppingCart,
    solutions: [
      "Headless Next.js Storefronts",
      "Multi-Vendor Marketplace Architectures",
      "Real-Time Inventory & POS Synchronization",
      "Personalized Product Recommendation Engines",
    ],
    highlight: "Sub-second page speeds with high-conversion checkout flows.",
  },
  {
    id: "education",
    name: "EdTech & Learning",
    tagline: "Interactive LMS, examination portals & virtual classrooms",
    icon: BookOpen,
    solutions: [
      "Custom Learning Management Systems (LMS)",
      "Live Streaming Virtual Classrooms",
      "Automated Assessment & Grading Engines",
      "Student Information & Fee Collection CRM",
    ],
    highlight: "Scalable video delivery and gamified progress tracking.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    tagline: "Production monitoring, asset lifecycle & supply chain ERP",
    icon: Factory,
    solutions: [
      "Smart Factory & Production Floor ERP",
      "Equipment Maintenance & Asset Tracking",
      "Quality Assurance & Batch Compliance Logs",
      "Supplier Procurement & Vendor Portals",
    ],
    highlight: "Automated batch analytics and operational uptime optimization.",
  },
];

export function Industries() {
  const [activeTab, setActiveTab] = React.useState<string>(industries[0].id);

  const activeIndustry = industries.find((i) => i.id === activeTab) || industries[0];

  const handleInquireIndustry = (industryName: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(
        new CustomEvent("softvarse:prefill-contact", {
          detail: {
            subject: `${industryName} Software Inquiry`,
            message: `Hi Softvarse team, I'd like to discuss custom software development for the "${industryName}" sector.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="industries"
      aria-label="Industries served by Softvarse Solutions"
      className="py-24 sm:py-28 border-y border-slate-200/80 relative overflow-hidden content-visibility-auto bg-white/85"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] blur-[140px]"
          style={{ background: "rgba(0,119,255,0.06)" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Domain Specialization
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold font-heading mb-6" style={{ color: "#0d1f5c" }}>
            Transforming <span className="gradient-text">Key Industries</span> With Technology
          </h2>
          <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600 leading-relaxed">
            We don&apos;t believe in one-size-fits-all software. Our engineers combine deep domain expertise with modern software frameworks to build specialized systems that solve real sector challenges.
          </p>
        </div>

        {/* Industry Grid Tabs */}
        <div
          role="tablist"
          aria-label="Industries"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3 mb-10"
        >
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isActive = ind.id === activeTab;
            return (
              <button
                type="button"
                role="tab"
                id={`industry-tab-${ind.id}`}
                aria-selected={isActive}
                aria-controls={`industry-panel-${ind.id}`}
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl transition-all duration-300 text-center cursor-pointer group ${
                  isActive
                    ? "border-2 border-[#0052cc] shadow-md bg-gradient-to-b from-white to-blue-50"
                    : "border border-blue-500/15 bg-white/90 hover:border-blue-300 hover:shadow-sm"
                }`}
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? "bg-blue-100/80" : "bg-slate-100"
                  }`}
                >
                  <Icon
                    aria-hidden={true}
                    className={`w-4 h-4 sm:w-5 sm:h-5 ${
                      isActive ? "text-[#0052cc]" : "text-slate-600"
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-bold leading-tight line-clamp-1 ${
                    isActive ? "text-[#0052cc]" : "text-[#0d1f5c]"
                  }`}
                >
                  {ind.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Detail Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.id}
            role="tabpanel"
            id={`industry-panel-${activeIndustry.id}`}
            aria-labelledby={`industry-tab-${activeIndustry.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl p-5 sm:p-8 lg:p-10 max-w-5xl mx-auto bg-gradient-to-br from-white to-blue-50/70 border border-blue-500/20"
            style={{ boxShadow: "0 20px 50px rgba(0, 70, 213, 0.08)" }}
          >
            <div className="flex flex-col lg:flex-row items-start justify-between gap-6 sm:gap-8">
              <div className="flex-1 space-y-4 w-full">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white"
                    style={{ background: "linear-gradient(135deg, #0052cc 0%, #0046d5 100%)" }}
                  >
                    <activeIndustry.icon className="w-6 h-6" aria-hidden={true} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-heading" style={{ color: "#0d1f5c" }}>
                      {activeIndustry.name} Solutions
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-600">
                      {activeIndustry.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed pt-2">
                  {activeIndustry.highlight}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleInquireIndustry(activeIndustry.name)}
                    className="glossy-btn px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white w-full sm:w-auto inline-flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Discuss {activeIndustry.name} Project
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="w-full lg:w-[460px] rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/80 shadow-xs shrink-0">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-4">
                  Tailored Applications We Engineer
                </h4>
                <ul className="space-y-3">
                  {activeIndustry.solutions.map((sol) => (
                    <li key={sol} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#0052cc] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm font-semibold text-slate-700 leading-snug">
                        {sol}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
