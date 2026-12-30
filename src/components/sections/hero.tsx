import Link from "next/link";
import { ArrowRight, Code2, Cpu, Globe, Smartphone, Sparkles, CheckCircle2 } from "lucide-react";
import { Hero3DStage } from "@/components/3d/hero-3d-stage";

const stats = [
  { value: "50+", label: "Projects" },
  { value: "98%", label: "Satisfaction" },
  { value: "5+", label: "Years" },
  { value: "24/7", label: "Support" },
];

const perks = ["Free Consultation", "On-time Delivery", "Post-launch Support"];

const techBadges = ["Next.js", "React", "Node.js", "TypeScript", "AWS", "MongoDB"];

const floatingIcons = [
  { Icon: Globe, top: "12%", left: "4%", color: "#0052cc", delay: "0s" },
  { Icon: Code2, top: "14%", right: "5%", color: "#0046d5", delay: "0.7s" },
  { Icon: Smartphone, bottom: "18%", right: "4%", color: "#0077ff", delay: "1.4s" },
  { Icon: Cpu, bottom: "22%", left: "4%", color: "#0052cc", delay: "2.1s" },
];

export function Hero() {
  return (
    <section
      className="relative min-h-[calc(100vh-4.5rem)] flex flex-col justify-start pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 50%, #f5f0ff 100%)" }}
    >
      {/* Ambient Background — static lightweight gradients on mobile, GPU-composited motion on desktop */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none" aria-hidden="true">
        <div
          className="water-blob-1 hidden sm:block absolute -top-28 -left-28 w-[650px] sm:w-[750px] h-[650px] sm:h-[750px] opacity-45 blur-[40px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,200,255,0.24) 0%, rgba(0,119,255,0.12) 50%, transparent 72%)",
          }}
        />
        <div
          className="water-blob-2 hidden sm:block absolute -bottom-36 -right-36 w-[650px] sm:w-[750px] h-[650px] sm:h-[750px] opacity-40 blur-[45px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,70,213,0.18) 0%, rgba(0,170,255,0.12) 50%, transparent 72%)",
          }}
        />
        <div
          className="water-blob-3 hidden md:block absolute top-1/4 left-1/3 w-[500px] h-[500px] opacity-30 blur-[50px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,200,255,0.18) 0%, rgba(0,119,255,0.08) 60%, transparent 75%)",
          }}
        />
        <div className="absolute inset-0 dot-grid opacity-50" />
      </div>

      {/* Floating icon cards — desktop large tall screens only, pure CSS animation */}
      {floatingIcons.map(({ Icon, top, left, right, bottom, color, delay }, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute z-0 hidden 2xl:block hero-floating-icon hero-float-anim pointer-events-none"
          style={{ top, left, right, bottom, animationDelay: delay }}
        >
          <div
            className="p-3.5 rounded-2xl shadow-md bg-white/80 backdrop-blur-md"
            style={{
              border: `1px solid ${color}25`,
              boxShadow: `0 4px 16px ${color}18, 0 1px 4px rgba(0,0,0,0.06)`,
            }}
          >
            <Icon size={26} color={color} aria-hidden="true" />
          </div>
        </div>
      ))}

      <div className="container mx-auto px-4 sm:px-6 relative z-10 my-auto">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* LEFT: Text — rendered as immediately visible SSR HTML for optimal mobile LCP */}
          <div className="flex-1 text-center lg:text-left w-full">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-6 sm:mb-7 max-w-full">
              <Sparkles className="w-4 h-4 shrink-0 text-[#0052cc]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-wide text-[#0052cc]">
                Custom Software &amp; Web Development Company
              </span>
            </div>

            {/* Heading */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] xl:text-[4.1rem] font-extrabold font-heading leading-[1.15] sm:leading-[1.1] mb-6 sm:mb-7"
              style={{ color: "#0d1f5c" }}
            >
              We Build <span className="shimmer-text">Digital Products</span>
              <br />
              <span className="gradient-text">That Grow Businesses</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-9 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Transform your vision into scalable, high-performance solutions. We specialize in{" "}
              <strong className="text-slate-800">SaaS, CRM, ERP</strong>, AI automation, and
              enterprise web development — partnering with startups and enterprises across India and
              worldwide.
            </p>

            {/* Perks */}
            <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 justify-center lg:justify-start mb-8 sm:mb-9">
              {perks.map((p) => (
                <div
                  key={p}
                  className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0052cc]" aria-hidden="true" />
                  {p}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10 sm:mb-12">
              <Link
                href="/#contact"
                className="glossy-btn px-7 sm:px-9 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white w-full sm:w-auto inline-flex items-center justify-center gap-2 group"
              >
                Get Free Consultation
                <ArrowRight
                  className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#portfolio"
                className="outline-btn px-7 sm:px-9 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                View Our Work
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-xs sm:max-w-md lg:max-w-sm mx-auto lg:mx-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center rounded-2xl py-3 px-2 bg-white/85 border border-blue-500/15"
                >
                  <div className="text-xl font-extrabold gradient-text-blue">{stat.value}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Interactive 3D Dashboard Stage */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <Hero3DStage techBadges={techBadges} />
          </div>
        </div>
      </div>
    </section>
  );
}
