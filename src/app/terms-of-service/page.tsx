import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BreadcrumbSchema } from "@/components/seo/schema-markup";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read Softvarse Solutions' Terms of Service to understand the terms and conditions governing your use of our website and custom software development services.",
  alternates: {
    canonical: "https://softvarse.in/terms-of-service",
  },
  openGraph: {
    type: "website",
    url: "https://softvarse.in/terms-of-service",
    title: "Terms of Service | Softvarse Solutions",
    description:
      "Terms and conditions governing use of the Softvarse Solutions website and software development services.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Softvarse Solutions",
    description:
      "Terms and conditions governing use of the Softvarse Solutions website and software development services.",
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  const lastUpdated = "August 6, 2026";

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://softvarse.in" },
          { name: "Terms of Service", url: "https://softvarse.in/terms-of-service" },
        ]}
      />
      <Navbar />
      <main id="main-content" className="min-h-screen pt-28 pb-20" style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 60%)" }}>
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-slate-600">
              <li><Link href="/" className="hover:text-[#0046d5] transition-colors font-medium">Home</Link></li>
              <li aria-hidden="true" className="text-slate-400">/</li>
              <li aria-current="page" className="text-[#0046d5] font-semibold">Terms of Service</li>
            </ol>
          </nav>

          <article className="rounded-3xl bg-white/90 border border-blue-100/80 shadow-xl p-8 md:p-12">
            <header className="mb-10 pb-8 border-b border-blue-50">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 bg-blue-50 border border-blue-200/80">
                <span className="text-xs font-bold tracking-wider uppercase text-[#0052cc]">Legal</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold font-heading mb-3" style={{ color: "#0d1f5c" }}>
                Terms of Service
              </h1>
              <p className="text-slate-600 font-medium">Last updated: {lastUpdated}</p>
            </header>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>1. Acceptance of Terms</h2>
                <p>
                  By accessing and using the website at <Link href="https://softvarse.in" className="text-[#0077ff] hover:underline">softvarse.in</Link> or engaging Softvarse Solutions for software development services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>2. Services</h2>
                <p>
                  Softvarse Solutions provides custom software development services including web development, SaaS platform development, CRM development, ERP development, mobile application development, UI/UX design, and related IT consulting services.
                </p>
                <p className="mt-3">
                  All service engagements are governed by separate project agreements or statements of work signed between Softvarse Solutions and the client.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>3. Intellectual Property</h2>
                <p>
                  Unless otherwise specified in a project agreement, upon full payment for services rendered, the client receives ownership of all custom-developed code and deliverables. Softvarse Solutions retains ownership of pre-existing tools, frameworks, and intellectual property used in the development process.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>4. Payment Terms</h2>
                <p>Payment terms are specified in individual project contracts. Generally:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>An advance payment is required before project commencement</li>
                  <li>Milestone-based payments apply for larger projects</li>
                  <li>Final payment is due upon project completion and before final delivery</li>
                  <li>Late payments may incur additional charges</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>5. Confidentiality</h2>
                <p>
                  Both parties agree to keep confidential any proprietary information shared during the course of the project. Softvarse Solutions will not disclose client business information, trade secrets, or project details to third parties without prior written consent.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>6. Limitation of Liability</h2>
                <p>
                  Softvarse Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, our services. Our total liability shall not exceed the amount paid for the specific service giving rise to the claim.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>7. Governing Law</h2>
                <p>
                  These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh, India.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>8. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. We will notify clients of significant changes via email. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>9. Contact</h2>
                <p>For questions about these Terms of Service, please contact us:</p>
                <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(0,119,255,0.04)", border: "1px solid rgba(0,119,255,0.12)" }}>
                  <p className="font-bold" style={{ color: "#0d1f5c" }}>Softvarse Solutions</p>
                  <p>Indore, Madhya Pradesh, India</p>
                  <p>Email: <a href="mailto:softvarse@gmail.com" className="text-[#0077ff] hover:underline">softvarse@gmail.com</a></p>
                </div>
              </section>

              <p className="text-sm text-slate-400 pt-4 border-t border-slate-100">
                <em>Note: This is a placeholder Terms of Service. Please replace it with a legally reviewed document tailored to your business before publishing.</em>
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
