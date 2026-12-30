import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

const serviceLinks = [
  { label: "Custom Software Development", href: "/services/custom-software-development" },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "Web Application Development", href: "/services/web-application-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI & Automation", href: "/services/ai-development-and-automation" },
  { label: "CRM & ERP Development", href: "/services/crm-and-erp-development" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
];

const companyLinks = [
  { label: "All Services", href: "/services" },
  { label: "About Us", href: "/#about" },
  { label: "Engagement Models", href: "/#engagement-models" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Technologies", href: "/#technologies" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/#contact" },
];

export function Footer() {
  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden content-visibility-auto bg-white/90 border-t border-blue-500/15"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-0 left-0 w-96 h-96 blur-[90px]"
          style={{ background: "rgba(0,119,255,0.06)" }}
        />
        <div
          className="water-blob-2 hidden md:block absolute bottom-0 right-0 w-96 h-96 blur-[90px]"
          style={{ background: "rgba(0,70,213,0.06)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-14">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center" aria-label="Softvarse Solutions — Home">
              <Image
                src="/images/logo.png"
                alt="Softvarse Solutions — Software Development Company in Indore"
                width={500}
                height={200}
                className="h-10 sm:h-12 w-auto max-w-[190px] sm:max-w-none drop-shadow-[0_0_10px_rgba(0,119,255,0.12)]"
              />
            </Link>
            <p className="text-slate-600 font-medium text-sm leading-relaxed">
              We build websites and full digital products that grow businesses. Expert SaaS, CRM, ERP, AI automation, and e-commerce development services based in Indore, India — serving clients worldwide.
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" aria-hidden="true" />
              <span className="text-emerald-700 font-bold text-xs">Available for projects</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/softvarse-solutions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Softvarse Solutions on LinkedIn"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#0052cc] hover:text-white hover:bg-[#0052cc] transition-all duration-300 hover:scale-105 bg-white border border-blue-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Footer services navigation">
            <h2 className="font-heading font-bold text-base mb-5" style={{ color: "#0d1f5c" }}>
              Services
            </h2>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-600 hover:text-[#0046d5] font-medium transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-[#0052cc] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company navigation">
            <h2 className="font-heading font-bold text-base mb-5" style={{ color: "#0d1f5c" }}>
              Company
            </h2>
            <ul className="space-y-2.5">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-slate-600 hover:text-[#0046d5] font-medium transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-[#0052cc] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="font-heading font-bold text-base mb-5" style={{ color: "#0d1f5c" }}>
              Contact
            </h2>
            <address className="not-italic">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg glossy-icon flex items-center justify-center shrink-0 bg-white shadow-xs">
                    <MapPin className="w-3.5 h-3.5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <span className="text-slate-600 font-medium text-sm leading-relaxed">
                    Indore, Madhya Pradesh, India
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg glossy-icon flex items-center justify-center shrink-0 bg-white shadow-xs">
                    <Phone className="w-3.5 h-3.5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <a
                    href="tel:+918989791230"
                    className="text-slate-600 hover:text-[#0046d5] font-medium text-sm transition-colors"
                  >
                    +91 89897 91230
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg glossy-icon flex items-center justify-center shrink-0 bg-white shadow-xs">
                    <Mail className="w-3.5 h-3.5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <a
                    href="mailto:softvarse@gmail.com"
                    className="text-slate-600 hover:text-[#0046d5] font-medium text-sm transition-colors"
                  >
                    softvarse@gmail.com
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left border-t border-blue-500/15">
          <p className="text-slate-600 font-medium text-xs sm:text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="text-[#0046d5] font-bold">Softvarse Solutions</span>. All rights reserved.
          </p>
          <nav aria-label="Footer legal navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/privacy-policy"
              className="text-slate-600 hover:text-[#0046d5] font-medium transition-colors text-xs sm:text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-slate-600 hover:text-[#0046d5] font-medium transition-colors text-xs sm:text-sm"
            >
              Terms of Service
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-slate-600 hover:text-[#0046d5] font-medium transition-colors text-xs sm:text-sm"
            >
              Sitemap
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
