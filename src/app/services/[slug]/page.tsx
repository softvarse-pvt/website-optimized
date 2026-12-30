import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  BreadcrumbSchema,
  FAQSchema,
  ServiceDetailSchema,
} from "@/components/seo/schema-markup";
import { SERVICE_PAGES, getServiceBySlug } from "@/lib/services-data";

const BASE_URL = "https://softvarse.in";

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `${BASE_URL}/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: `${service.seoTitle} | Softvarse Solutions`,
      description: service.metaDescription,
      siteName: "Softvarse Solutions",
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${service.name} — Softvarse Solutions`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | Softvarse Solutions`,
      description: service.metaDescription,
      images: ["/images/og-image.jpg"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/services/${service.slug}`;
  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Services", url: `${BASE_URL}/services` },
          { name: service.name, url: pageUrl },
        ]}
      />
      <ServiceDetailSchema
        name={service.name}
        description={service.metaDescription}
        url={pageUrl}
      />
      <FAQSchema faqs={service.faqs} />
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pt-28 sm:pt-32 pb-20"
        style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 55%, #f5f0ff 100%)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-[#0046d5] font-medium transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                /
              </li>
              <li>
                <Link href="/services" className="hover:text-[#0046d5] font-medium transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                /
              </li>
              <li aria-current="page" className="text-[#0046d5] font-semibold">
                {service.shortTitle}
              </li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-14">
            <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0052cc]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc]">
                {service.heroBadge}
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading leading-tight mb-5"
              style={{ color: "#0d1f5c" }}
            >
              {service.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed mb-8 font-medium">
              {service.lead}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/#contact"
                className="glossy-btn px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-white inline-flex items-center justify-center gap-2"
              >
                Request Free Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#portfolio"
                className="outline-btn px-8 py-3.5 rounded-full text-sm sm:text-base font-bold inline-flex items-center justify-center"
              >
                View Portfolio
              </Link>
            </div>
          </header>

          {/* Overview */}
          <section className="glass-card rounded-3xl p-6 sm:p-10 mb-10">
            <h2
              className="text-2xl sm:text-3xl font-extrabold font-heading mb-4"
              style={{ color: "#0d1f5c" }}
            >
              {service.overviewTitle}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              {service.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Deliverables */}
          <section className="mb-12">
            <h2
              className="text-2xl sm:text-3xl font-extrabold font-heading mb-6"
              style={{ color: "#0d1f5c" }}
            >
              What We Deliver
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.deliverables.map((item) => (
                <div key={item.title} className="glossy-service-card rounded-2xl p-6">
                  <h3 className="text-lg font-bold font-heading mb-2" style={{ color: "#0d1f5c" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use Cases */}
          <section className="mb-12">
            <h2
              className="text-2xl sm:text-3xl font-extrabold font-heading mb-6"
              style={{ color: "#0d1f5c" }}
            >
              Common Use Cases
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.useCases.map((uc) => (
                <div key={uc.title} className="glass-card rounded-2xl p-6 border border-blue-500/15">
                  <h3 className="text-base font-bold font-heading mb-2" style={{ color: "#0d1f5c" }}>
                    {uc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{uc.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Stack & Why Softvarse */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h2 className="text-xl font-extrabold font-heading mb-4" style={{ color: "#0d1f5c" }}>
                Technologies We Use
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-[#0046d5] border border-blue-200/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h2 className="text-xl font-extrabold font-heading mb-4" style={{ color: "#0d1f5c" }}>
                Why Partner With Softvarse
              </h2>
              <ul className="space-y-3">
                {service.whySoftvarse.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0052cc] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FAQs */}
          <section className="mb-12">
            <h2
              className="text-2xl sm:text-3xl font-extrabold font-heading mb-6"
              style={{ color: "#0d1f5c" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white/95 rounded-2xl p-6 border border-blue-500/15 shadow-xs"
                >
                  <h3 className="text-base sm:text-lg font-bold font-heading mb-2" style={{ color: "#0d1f5c" }}>
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Services */}
          <section className="mb-12">
            <h2
              className="text-xl sm:text-2xl font-extrabold font-heading mb-5"
              style={{ color: "#0d1f5c" }}
            >
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="glass-card rounded-2xl p-5 hover:border-blue-400 transition-colors group"
                >
                  <h3
                    className="text-sm font-bold font-heading mb-1.5 group-hover:text-[#0046d5]"
                    style={{ color: "#0d1f5c" }}
                  >
                    {rel.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0052cc]">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section
            aria-label="Start your project"
            className="rounded-3xl p-8 sm:p-12 text-center text-white"
            style={{ background: "linear-gradient(135deg, #0d1f5c 0%, #0046d5 55%, #0066e6 100%)" }}
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading mb-3">
              Plan Your {service.shortTitle} Project
            </h2>
            <p className="text-blue-50 max-w-2xl mx-auto mb-7 text-sm sm:text-base leading-relaxed">
              Tell us about your scope, timeline, and business goals. Our team will respond with a
              clear technical recommendation.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#0046d5] font-bold text-sm sm:text-base shadow-lg hover:-translate-y-0.5 transition-transform"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
