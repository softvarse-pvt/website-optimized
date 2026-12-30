"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { name: "Services", section: "services", href: "/services" },
  { name: "Models", section: "engagement-models", href: "/#engagement-models" },
  { name: "Technologies", section: "technologies", href: "/#technologies" },
  { name: "Portfolio", section: "portfolio", href: "/#portfolio" },
  { name: "About", section: "about", href: "/#about" },
  { name: "Contact", section: "contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("");

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!isHome) return;
    const sectionIds = navLinks.map((l) => l.section);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  React.useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    setIsMobileMenuOpen(false);
    if (isHome) {
      const el = document.getElementById(section);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-[background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isScrolled
          ? "glossy-navbar py-1"
          : "py-2 border-b border-transparent bg-white/85 md:bg-white/70 md:backdrop-blur-md"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 md:h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center z-50 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
          aria-label="Softvarse Solutions — Home"
          onClick={(e) => {
            setIsMobileMenuOpen(false);
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <Image
            src="/images/logo.png"
            alt="Softvarse Solutions — Software Development Company"
            width={500}
            height={200}
            className="h-10 sm:h-12 md:h-14 w-auto max-w-[150px] sm:max-w-[190px] md:max-w-none"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 ml-auto" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = isHome
              ? activeSection === link.section
              : link.href === "/services" && pathname.startsWith("/services");
            const targetHref = isHome ? `/#${link.section}` : link.href;

            return (
              <Link
                key={link.name}
                href={targetHref}
                onClick={(e) => handleNavClick(e, link.section)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold transition-colors duration-200 group rounded-lg",
                  isActive
                    ? "text-[#0046d5]"
                    : "text-slate-700 hover:text-[#0046d5]"
                )}
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 rounded-lg bg-blue-50/0 group-hover:bg-blue-50 transition-colors duration-200" />
                <span
                  className={cn(
                    "absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-[#0052cc] to-[#00aaff] transition-transform duration-300 origin-left",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="glossy-btn ml-3 px-6 py-2.5 rounded-full text-sm font-bold text-white shrink-0 inline-flex items-center gap-2"
          >
            Get Consultation
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden z-50 p-2.5 rounded-xl border border-slate-200 bg-white/95 text-slate-700 shadow-sm hover:border-blue-300 transition-colors cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="absolute top-full left-0 w-full py-4 px-4 flex flex-col gap-2 md:hidden bg-white/98 border-t border-blue-100 shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = isHome
                ? activeSection === link.section
                : link.href === "/services" && pathname.startsWith("/services");
              const targetHref = isHome ? `/#${link.section}` : link.href;

              return (
                <Link
                  key={link.name}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, link.section)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl font-semibold border border-transparent transition-colors",
                    isActive
                      ? "text-[#0046d5] bg-blue-50 border-blue-100"
                      : "text-slate-700 hover:text-[#0046d5] hover:bg-blue-50 hover:border-blue-100"
                  )}
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 text-[#0052cc]" aria-hidden="true" />
                </Link>
              );
            })}
            <div className="mt-2 pt-3 border-t border-blue-50">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="glossy-btn w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2"
              >
                Get Free Consultation
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
