"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  TrendingUp,
  ShieldCheck,
  Rocket,
  ShoppingCart,
  Briefcase,
  Palette,
} from "lucide-react";

interface Hero3DStageProps {
  techBadges: string[];
}

export function Hero3DStage({ techBadges }: Hero3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 140, damping: 24, mass: 0.65 });
  const mouseY = useSpring(y, { stiffness: 140, damping: 24, mass: 0.65 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

  const glareX = useTransform(mouseX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["10%", "90%"]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 350px at ${gx} ${gy}, rgba(255,255,255,0.45), rgba(0,200,255,0.12) 35%, transparent 75%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-lg lg:max-w-none [perspective:1400px] select-none"
    >
      {/* Soft ambient outer glow */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -inset-6 rounded-3xl blur-3xl opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,200,255,0.3) 0%, rgba(0,70,213,0.2) 60%, transparent 80%)",
        }}
      />

      {/* 3D Floating Stage Container (illustrative UI mockup) */}
      <motion.div
        aria-hidden="true"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-3xl overflow-visible"
      >
        {/* Main Glass Dashboard Card */}
        <div
          className="relative rounded-3xl overflow-hidden bg-white/95 md:bg-white/88 md:backdrop-blur-2xl"
          style={{
            border: "1px solid rgba(0, 119, 255, 0.2)",
            boxShadow:
              "0 30px 80px rgba(0, 70, 213, 0.14), 0 4px 20px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 1)",
            transform: "translateZ(0)",
          }}
        >
          {/* Top accent 3D gradient stripe */}
          <div
            className="h-1.5 w-full"
            style={{ background: "linear-gradient(90deg, #0046d5 0%, #0077ff 50%, #00c8ff 100%)" }}
          />

          {/* Browser Chrome Header */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-100 bg-white/60">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 mx-3 h-6 rounded-full flex items-center px-3 gap-2 bg-slate-100/80 border border-slate-200/50">
              <div className="w-2 h-2 rounded-full bg-[#0052cc]" />
              <span className="text-slate-600 text-xs font-mono">softvarse.in</span>
            </div>
          </div>

          {/* Card Body with 3D Depth Layers */}
          <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
            {/* Logo Nav Strip */}
            <div
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50/90 border border-slate-100 gap-2 shadow-xs"
              style={{ transform: "translateZ(15px)" }}
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={500}
                height={200}
                loading="eager"
                className="h-7 sm:h-8 w-auto max-w-[120px] sm:max-w-none shrink-0"
              />
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <div className="hidden sm:flex gap-1.5">
                  {["Services", "About", "Contact"].map((t) => (
                    <div
                      key={t}
                      className="px-2 py-1 rounded text-[10px] text-slate-600 bg-white border border-slate-200/80 font-medium"
                    >
                      {t}
                    </div>
                  ))}
                </div>
                <div
                  className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] font-bold text-white shrink-0 shadow-xs"
                  style={{ background: "linear-gradient(135deg, #0052cc, #0046d5)" }}
                >
                  Hire Us
                </div>
              </div>
            </div>

            {/* 3D Elevated Metric Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3" style={{ transform: "translateZ(28px)" }}>
              {[
                { label: "Growth", value: "+18%", delta: "SaaS Scale", c: "#0052cc" },
                { label: "Projects", value: "50+ Live", delta: "Delivered", c: "#0046d5" },
                { label: "Rating", value: "4.9 / 5", delta: "98% Happy", c: "#0052cc" },
              ].map((card, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-white border border-slate-100 relative overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ transform: "translateZ(32px)" }}
                >
                  <div
                    className="absolute top-0 right-0 w-8 h-8 rounded-bl-full opacity-10"
                    style={{ background: card.c }}
                  />
                  <div className="text-[10px] text-slate-600 font-semibold mb-1 uppercase tracking-wider">
                    {card.label}
                  </div>
                  <div className="text-sm font-bold" style={{ color: "#0d1f5c" }}>
                    {card.value}
                  </div>
                  <div className="text-[10px] mt-0.5 font-bold" style={{ color: card.c }}>
                    {card.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* 3D Delivery Rate Chart (GPU-composited scaleY instead of layout height) */}
            <div
              className="rounded-xl p-3 sm:p-4 bg-slate-50/90 border border-slate-100 shadow-xs"
              style={{ transform: "translateZ(20px)" }}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <span className="text-xs font-semibold text-slate-600">Delivery Velocity</span>
                <span className="text-xs font-bold text-[#0052cc]">On-Time Delivery</span>
              </div>
              <div className="flex items-end gap-1 h-12 sm:h-14">
                {[55, 70, 60, 82, 68, 88, 75, 92, 70, 85, 90, 98].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm hero-bar-grow"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${0.08 + i * 0.03}s`,
                      background:
                        i >= 10
                          ? "linear-gradient(180deg, #00aaff, #0046d5)"
                          : `rgba(0,119,255,${0.18 + (h / 100) * 0.35})`,
                      minWidth: "4px",
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1.5 sm:mt-2">
                {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((m) => (
                  <span key={m} className="text-[10px] text-slate-600 font-medium">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* 3D Project Live Cards */}
            <div className="grid grid-cols-2 gap-2" style={{ transform: "translateZ(26px)" }}>
              {[
                { label: "SaaS Platform", Icon: Rocket, status: "Live", sc: "#15803d" },
                { label: "E-commerce", Icon: ShoppingCart, status: "Building", sc: "#0052cc" },
                { label: "CRM System", Icon: Briefcase, status: "Live", sc: "#15803d" },
                { label: "UI/UX Design", Icon: Palette, status: "Review", sc: "#b45309" },
              ].map(({ label, Icon, status, sc }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 p-2 sm:p-2.5 rounded-lg bg-white border border-slate-100 shadow-xs"
                >
                  <div className="w-6 h-6 rounded-md bg-blue-50 flex items-center justify-center text-[#0052cc] shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold truncate" style={{ color: "#0d1f5c" }}>
                      {label}
                    </div>
                    <div className="text-[10px] font-bold" style={{ color: sc }}>
                      {status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Liquid Light Glare Reflection */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background: glareBg,
              transform: "translateZ(1px)",
            }}
          />
        </div>

        {/* 3D Floating Badge 1: Top Right */}
        <div
          style={{ transform: "translateZ(55px)" }}
          className="hero-float-anim absolute -top-4 -right-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white shadow-xl border border-blue-100 z-30"
        >
          <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-[#0052cc]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              Fast Delivery
            </div>
            <div className="text-xs font-extrabold text-[#0046d5]">On-Time Sprints</div>
          </div>
        </div>

        {/* 3D Floating Badge 2: Bottom Left */}
        <div
          style={{ transform: "translateZ(50px)", animationDelay: "1.2s" }}
          className="hero-float-anim absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white shadow-xl border border-blue-100 z-30"
        >
          <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              Security
            </div>
            <div className="text-xs font-extrabold text-[#0d1f5c]">100% IP Ownership</div>
          </div>
        </div>
      </motion.div>

      {/* Tech badges below */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
        {techBadges.map((badge) => (
          <span
            key={badge}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs bg-white/95 text-[#0046d5] border border-blue-500/20"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}
