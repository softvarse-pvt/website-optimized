"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechFlow",
    content:
      "Softvarse Solutions transformed our digital presence. Their team delivered a robust SaaS platform ahead of schedule with flawless execution. Absolutely world-class service.",
    avatar: "/images/avatars/sarah.webp",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, GrowthX",
    content:
      "The level of technical expertise and strategic thinking they brought to our e-commerce project was unmatched. They understood our vision perfectly and delivered beyond expectations.",
    avatar: "/images/avatars/michael.webp",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "CTO, HealthSync",
    content:
      "Security and compliance were our top concerns. Softvarse built a CRM that exceeded our expectations in both performance and safety. Best tech partner we have ever worked with.",
    avatar: "/images/avatars/emily.webp",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto"
      style={{
        background: "linear-gradient(180deg, rgba(240,246,255,0.5) 0%, rgba(255,255,255,0.8) 100%)",
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 right-0 w-96 h-96 blur-[90px]"
          style={{ background: "rgba(0,119,255,0.08)" }}
        />
        <div
          className="water-blob-2 hidden md:block absolute top-1/2 left-0 w-80 h-80 blur-[90px]"
          style={{ background: "rgba(0,70,213,0.07)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Client Stories
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-4 sm:mb-5"
            style={{ color: "#0d1f5c" }}
          >
            What Our Clients <span className="gradient-text">Say</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-slate-600 font-medium">
            Don&apos;t just take our word for it. Hear from the businesses we&apos;ve helped grow.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((test, index) => (
            <motion.figure
              key={test.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative rounded-2xl p-5 sm:p-7 group overflow-hidden bg-white border border-blue-500/15"
              style={{ boxShadow: "0 8px 30px rgba(0,70,213,0.06)" }}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                style={{ background: "linear-gradient(90deg, #0052cc, #00c8ff)" }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-5" role="img" aria-label={`${test.rating} out of 5 stars`}>
                {[...Array(test.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4"
                    fill="#0052cc"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <Quote
                aria-hidden="true"
                className="absolute top-5 right-5 w-10 h-10 opacity-[0.06]"
                style={{ color: "#0d1f5c" }}
              />

              <blockquote className="mb-7 text-base italic leading-relaxed relative z-10 font-medium text-slate-700">
                &ldquo;{test.content}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-4 pt-5 relative z-10 border-t border-blue-500/10">
                <div className="relative shrink-0">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-slate-100 border-2 border-blue-200/80 shadow-xs">
                    <Image
                      src={test.avatar}
                      alt={`Portrait of ${test.name}, ${test.role}`}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-600 border-2 border-white"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: "#0d1f5c" }}>
                    {test.name}
                  </h3>
                  <p className="text-xs mt-0.5 font-bold text-[#0052cc]">{test.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
