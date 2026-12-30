import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BreadcrumbSchema } from "@/components/seo/schema-markup";
import { SERVICE_PAGES } from "@/lib/services-data";

const BASE_URL = "https://softvarse.in";

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Explore Softvarse Solutions services: custom software, SaaS, web apps, mobile apps, AI automation, CRM & ERP, e-commerce, and UI/UX design.",
  alternates: {
    canonical: `${BASE_URL}/services`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/services`,
    title: "Software Development Services | Softvarse Solutions",
    description:
      "Full-cycle custom software, SaaS, web apps, mobile PWAs, AI automation, CRM/ERP, e-commerce, and UI/UX design for India and global clients.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Development Services | Softvarse Solutions",
    description:
      "Explore custom software, SaaS, web, mobile, AI automation, CRM/ERP, e-commerce, and UI/UX design services.",
    images: ["/images/og-image.jpg"],
  },
};

export default function ServicesHubPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Services", url: `${BASE_URL}/services` },
        ]}
      />
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pt-28 sm:pt-32 pb-20"
        style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 55%, #f5f0ff 100%)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-[#0046d5] font-medium transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                /
              </li>
              <li aria-current="page" className="text-[#0046d5] font-semibold">
                Services
              </li>
            </ol>
          </nav>

          <header className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0052cc]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc]">
                Our Capabilities
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading leading-tight mb-5"
              style={{ color: "#0d1f5c" }}
            >
              Software &amp; Digital <span className="gradient-text">Development Services</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              Softvarse Solutions partners with startups and enterprises across India and global
              markets to design, engineer, and maintain reliable software products.
            </p>
          </header>

          <section aria-label="Service offerings" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {SERVICE_PAGES.map((service) => (
              <article
                key={service.slug}
                className="glossy-service-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0052cc] bg-blue-50 border border-blue-200/70 px-3 py-1 rounded-full mb-4">
                    {service.heroBadge}
                  </span>
                  <h2
                    className="text-xl sm:text-2xl font-bold font-heading mb-3"
                    style={{ color: "#0d1f5c" }}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#0046d5] transition-colors"
                    >
                      {service.name}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    {service.lead}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d.title} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0052cc] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{d.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0052cc] hover:text-[#003399]"
                  >
                    Explore {service.shortTitle}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <section
            aria-label="Consultation call to action"
            className="rounded-3xl p-8 sm:p-12 text-center text-white"
            style={{ background: "linear-gradient(135deg, #0d1f5c 0%, #0046d5 55%, #0066e6 100%)" }}
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading mb-3">
              Not Sure Which Approach Fits Your Roadmap?
            </h2>
            <p className="text-blue-50 max-w-2xl mx-auto mb-7 text-sm sm:text-base leading-relaxed">
              Share your goals with our engineering team and we will recommend a practical architecture,
              engagement model, and rollout plan.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#0046d5] font-bold text-sm sm:text-base shadow-lg hover:-translate-y-0.5 transition-transform"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
