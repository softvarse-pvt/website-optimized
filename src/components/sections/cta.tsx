import Link from "next/link";
import { ArrowRight, Phone, Mail, MessageCircle, Sparkles, CheckCircle2, Clock, Shield } from "lucide-react";

const trustSignals = [
  { icon: CheckCircle2, label: "Free Consultation" },
  { icon: Clock, label: "48h Response Time" },
  { icon: Shield, label: "NDA Protected" },
  { icon: Sparkles, label: "No Hidden Costs" },
];

const counters = [
  { value: "50+", sub: "Projects Delivered" },
  { value: "98%", sub: "Client Satisfaction" },
  { value: "5+", sub: "Years Experience" },
  { value: "24/7", sub: "Support Available" },
];

export function CTA() {
  return (
    <section
      id="cta"
      aria-label="Call to action — Start your project with Softvarse Solutions"
      className="relative py-24 sm:py-28 overflow-hidden content-visibility-auto"
      style={{
        background: "linear-gradient(135deg, #0d1f5c 0%, #0046d5 50%, #0066e6 100%)",
      }}
    >
      {/* Decorative fluid water blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="water-blob-1 hidden md:block absolute -top-40 -left-40 w-[600px] h-[600px] opacity-25"
          style={{ background: "radial-gradient(circle, rgba(0,200,255,0.6) 0%, transparent 70%)" }}
        />
        <div
          className="water-blob-2 hidden md:block absolute -bottom-40 -right-40 w-[600px] h-[600px] opacity-20"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Counters row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {counters.map((c) => (
            <div
              key={c.sub}
              className="text-center py-5 px-4 rounded-2xl bg-white/10 border border-white/20"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{c.value}</div>
              <div className="text-sm text-blue-100 font-medium">{c.sub}</div>
            </div>
          ))}
        </div>

        {/* Main CTA card */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 bg-white/15 border border-white/30">
            <Sparkles className="w-4 h-4 text-yellow-300" aria-hidden="true" />
            <span className="text-sm font-bold text-white tracking-wide">
              Ready to Build Something Great?
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-[1.15] sm:leading-[1.1] mb-5 sm:mb-6">
            Let&apos;s Turn Your Idea{" "}
            <span className="text-cyan-200">Into Reality</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-blue-50 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Partner with Softvarse Solutions — Indore&apos;s software development team serving India
            and global businesses — to build scalable, high-performance digital products.
          </p>

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-8 sm:mb-10">
            {trustSignals.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/12 border border-white/25"
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-100" aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 w-full max-w-md sm:max-w-none mx-auto">
            <Link
              href="/#contact"
              id="cta-start-project"
              className="group px-7 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 transition-all duration-300 w-full sm:w-auto bg-white text-[#0046d5] shadow-xl hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Start Your Project
              <ArrowRight
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>

            <a
              href="tel:+918989791230"
              id="cta-call-now"
              className="group px-7 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 transition-all duration-300 text-white w-full sm:w-auto bg-white/15 border border-white/40 hover:bg-white/25 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Now
            </a>
          </div>

          {/* Contact micro-links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-blue-50">
            <a
              href="mailto:softvarse@gmail.com"
              className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              softvarse@gmail.com
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/25" aria-hidden="true" />
            <a
              href="https://wa.me/918989791230"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/25" aria-hidden="true" />
            <a
              href="tel:+918989791230"
              className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              +91 89897 91230
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
