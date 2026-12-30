"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Search,
  Monitor,
  Shield,
  FileCode2,
  TrendingUp,
  Headphones,
  RefreshCw,
  Clock,
  DollarSign,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

const reasons = [
  { title: "Fast Performance", icon: Zap, desc: "Core Web Vitals optimized for speed." },
  { title: "SEO Friendly", icon: Search, desc: "Built with search engines in mind." },
  { title: "Responsive Design", icon: Monitor, desc: "Flawless on all devices." },
  { title: "Secure Architecture", icon: Shield, desc: "Enterprise-level security." },
  { title: "Clean Code", icon: FileCode2, desc: "Maintainable and scalable." },
  { title: "Scalable Systems", icon: TrendingUp, desc: "Grows with your business." },
  { title: "Dedicated Support", icon: Headphones, desc: "24/7 technical assistance." },
  { title: "Agile Development", icon: RefreshCw, desc: "Iterative & flexible approach." },
  { title: "On-Time Delivery", icon: Clock, desc: "Strict adherence to deadlines." },
  { title: "Affordable Pricing", icon: DollarSign, desc: "High ROI without hidden costs." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto bg-white/70">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] blur-[120px]"
          style={{ background: "rgba(0,70,213,0.06)" }}
        />
        <div className="absolute inset-0 dot-grid opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Our Edge
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-5"
            style={{ color: "#0d1f5c" }}
          >
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-slate-600 font-medium">
            We don&apos;t just build software; we build partnerships. Here&apos;s why businesses trust us with their digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <TiltCard maxTilt={8} scale={1.02} className="h-full rounded-2xl">
                  <div className="glass-card p-6 rounded-2xl hover:border-blue-300 group h-full flex flex-col justify-between border border-blue-500/15">
                    <div>
                      <div
                        style={{ transform: "translateZ(24px)" }}
                        className="w-12 h-12 rounded-full glossy-icon flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                      >
                        <Icon className="w-6 h-6 text-[#0052cc]" aria-hidden="true" />
                      </div>
                      <h3
                        style={{ color: "#0d1f5c", transform: "translateZ(18px)" }}
                        className="text-base font-bold mb-2"
                      >
                        {reason.title}
                      </h3>
                      <p
                        style={{ transform: "translateZ(8px)" }}
                        className="text-sm text-slate-600 font-medium leading-relaxed"
                      >
                        {reason.desc}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-4 h-1 w-full origin-left scale-x-0 group-hover:scale-x-100 bg-gradient-to-r from-[#0052cc] to-[#00c8ff] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full"
                    />
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
