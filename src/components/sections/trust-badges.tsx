"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Award, Clock, Users2, CheckCircle2 } from "lucide-react";

const trustItems = [
  {
    icon: Star,
    badge: "Clutch Verified",
    score: "4.9 / 5.0",
    detail: "Top Software Developers",
    color: "#0077ff",
  },
  {
    icon: Award,
    badge: "GoodFirms Rated",
    score: "5.0 / 5.0",
    detail: "Top Custom Web & App Agency",
    color: "#0046d5",
  },
  {
    icon: ShieldCheck,
    badge: "Enterprise Security",
    score: "100% IP & NDA",
    detail: "Complete Code Ownership",
    color: "#00aaff",
  },
  {
    icon: Clock,
    badge: "Agile Delivery",
    score: "99% On-Time",
    detail: "Sprint-Based Milestones",
    color: "#0077ff",
  },
  {
    icon: Users2,
    badge: "Global Reach",
    score: "50+ Projects",
    detail: "Startups & Enterprises",
    color: "#00c8ff",
  },
];

export function TrustBadges() {
  return (
    <section
      aria-label="Softvarse Ratings and Trust Signals"
      className="relative py-8 border-y border-slate-200/80 z-20"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(240,246,255,0.85) 100%)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative p-4 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(255, 255, 255, 0.8)",
                  border: "1px solid rgba(0, 119, 255, 0.12)",
                  boxShadow: "0 4px 18px rgba(0, 70, 213, 0.04)",
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: "rgba(0, 119, 255, 0.08)",
                      border: "1px solid rgba(0, 119, 255, 0.15)",
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.color }} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate">
                        {item.badge}
                      </span>
                      <CheckCircle2 className="w-3 h-3 text-[#0077ff] shrink-0" aria-hidden="true" />
                    </div>
                    <div className="text-base font-extrabold tracking-tight" style={{ color: "#0d1f5c" }}>
                      {item.score}
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
