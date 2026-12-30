"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Rocket, Users, Star } from "lucide-react";
import Image from "next/image";

const expertise = [
  "Website Development",
  "SaaS Development",
  "CRM Systems",
  "ERP Solutions",
  "Custom Software",
  "E-commerce",
  "Admin Panels",
  "RESTful APIs",
];

const highlights = [
  { icon: Rocket, value: "50+", label: "Projects Launched" },
  { icon: Users, value: "30+", label: "Happy Clients" },
  { icon: Star, value: "5.0", label: "Average Rating" },
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto"
      style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(240,246,255,0.5) 100%)" }}
    >
      {/* Background water effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/4 right-0 w-96 h-96 blur-[80px]"
          style={{ background: "rgba(0,170,255,0.12)" }}
        />
        <div
          className="water-blob-2 hidden md:block absolute bottom-1/4 left-0 w-80 h-80 blur-[80px]"
          style={{ background: "rgba(0,70,213,0.08)" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
              <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
                Who We Are
              </span>
            </div>

            <h2
              className="text-3xl md:text-5xl font-extrabold font-heading mb-6 leading-tight"
              style={{ color: "#0d1f5c" }}
            >
              About <span className="gradient-text">Softvarse Solutions</span>
            </h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed mb-8">
              We are an IT company based in Indore, India, serving clients domestically and
              internationally. Our engineers and designers collaborate to build scalable, secure,
              and high-performing web applications and custom software that drive business growth
              and operational efficiency.
            </p>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-8 sm:mb-10">
              {expertise.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 sm:gap-3 glass-card px-3 py-2.5 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0052cc]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-bold" style={{ color: "#0d1f5c" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {highlights.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-xl p-3 sm:p-4 text-center border border-blue-500/15"
                >
                  <Icon
                    className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1.5 sm:mb-2 text-[#0052cc]"
                    aria-hidden="true"
                  />
                  <div className="text-xl sm:text-2xl font-extrabold gradient-text-blue">
                    {value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold mt-0.5">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex-1 w-full relative overflow-hidden sm:overflow-visible"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Decorative rings */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-8 rounded-full border border-blue-200/50 animate-spin-slow pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-4 rounded-full border border-blue-300/30 pointer-events-none"
            />

            <div
              className="relative rounded-3xl overflow-hidden max-w-full bg-white/95 md:bg-white/85 md:backdrop-blur-2xl"
              style={{
                border: "1px solid rgba(0,119,255,0.15)",
                boxShadow: "0 30px 80px rgba(0,70,213,0.1), inset 0 1px 0 rgba(255,255,255,1)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 opacity-30"
                style={{
                  background: "linear-gradient(to top right, rgba(0,119,255,0.05), rgba(0,200,255,0.05))",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
              />

              <div className="relative aspect-square flex flex-col items-center justify-center p-10 sm:p-12 z-20">
                <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-64 h-64 rounded-full blur-[60px]"
                    style={{ background: "rgba(0,170,255,0.08)" }}
                  />
                </div>

                <div className="hero-float-anim relative z-10 flex flex-col items-center w-full px-6">
                  <Image
                    src="/images/logo-icon.png"
                    alt="Softvarse Solutions emblem"
                    width={500}
                    height={500}
                    sizes="(max-width: 640px) 220px, 320px"
                    className="w-full max-w-[240px] sm:max-w-[300px] h-auto drop-shadow-[0_0_20px_rgba(0,119,255,0.18)] mb-6"
                  />
                  <div className="text-center">
                    <p className="text-sm font-bold tracking-widest uppercase mb-1 text-[#0052cc]">
                      Your Vision. Our Technology.
                    </p>
                    <div className="glow-divider w-32 mx-auto" aria-hidden="true" />
                  </div>
                </div>

                {/* Corner decorations */}
                <div aria-hidden="true" className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 rounded-tl-xl border-blue-400/35" />
                <div aria-hidden="true" className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 rounded-tr-xl border-blue-400/35" />
                <div aria-hidden="true" className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 rounded-bl-xl border-blue-400/35" />
                <div aria-hidden="true" className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 rounded-br-xl border-blue-400/35" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
