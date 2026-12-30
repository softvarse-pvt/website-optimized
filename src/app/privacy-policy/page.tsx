import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BreadcrumbSchema } from "@/components/seo/schema-markup";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read Softvarse Solutions' Privacy Policy to understand how we collect, use, and protect your personal information when you use our software development services.",
  alternates: {
    canonical: "https://softvarse.in/privacy-policy",
  },
  openGraph: {
    type: "website",
    url: "https://softvarse.in/privacy-policy",
    title: "Privacy Policy | Softvarse Solutions",
    description:
      "How Softvarse Solutions collects, uses, and protects your personal information.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Softvarse Solutions",
    description:
      "How Softvarse Solutions collects, uses, and protects your personal information.",
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "August 6, 2026";

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://softvarse.in" },
          { name: "Privacy Policy", url: "https://softvarse.in/privacy-policy" },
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
              <li aria-current="page" className="text-[#0046d5] font-semibold">Privacy Policy</li>
            </ol>
          </nav>

          <article className="rounded-3xl bg-white/90 border border-blue-100/80 shadow-xl p-8 md:p-12">
            <header className="mb-10 pb-8 border-b border-blue-50">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 bg-blue-50 border border-blue-200/80">
                <span className="text-xs font-bold tracking-wider uppercase text-[#0052cc]">Legal</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold font-heading mb-3" style={{ color: "#0d1f5c" }}>
                Privacy Policy
              </h1>
              <p className="text-slate-600 font-medium">Last updated: {lastUpdated}</p>
            </header>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>1. Introduction</h2>
                <p>
                  Welcome to Softvarse Solutions (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are a custom software development company based in Indore, Madhya Pradesh, India. We are committed to protecting your personal information and your right to privacy.
                </p>
                <p className="mt-3">
                  This Privacy Policy describes how we collect, use, and share information when you visit our website at <Link href="https://softvarse.in" className="text-[#0077ff] hover:underline">softvarse.in</Link> or engage our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>2. Information We Collect</h2>
                <p>We collect information you provide directly to us, including:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li><strong>Contact information:</strong> Name, email address, phone number, and company name when you fill out our contact form or request a consultation.</li>
                  <li><strong>Project information:</strong> Details about your project requirements that you share with us.</li>
                  <li><strong>Communications:</strong> Records of correspondence if you contact us.</li>
                  <li><strong>Usage data:</strong> Information about how you use our website, including pages visited and time spent on the site.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Respond to your inquiries and provide requested services</li>
                  <li>Send you project updates, proposals, and invoices</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                  <li>Send you marketing communications (only with your consent)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>4. Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website and business, provided they agree to keep your information confidential.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>5. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>6. Cookies</h2>
                <p>
                  Our website may use cookies and similar tracking technologies to enhance your browsing experience. You can control cookie settings through your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Access, correct, or delete your personal information</li>
                  <li>Withdraw consent at any time</li>
                  <li>Request restriction of processing</li>
                  <li>Lodge a complaint with a supervisory authority</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>8. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(0,119,255,0.04)", border: "1px solid rgba(0,119,255,0.12)" }}>
                  <p className="font-bold" style={{ color: "#0d1f5c" }}>Softvarse Solutions</p>
                  <p>Indore, Madhya Pradesh, India</p>
                  <p>Email: <a href="mailto:softvarse@gmail.com" className="text-[#0077ff] hover:underline">softvarse@gmail.com</a></p>
                </div>
              </section>

              <p className="text-sm text-slate-400 pt-4 border-t border-slate-100">
                <em>Note: This is a placeholder Privacy Policy. Please replace it with a legally reviewed policy tailored to your business before publishing.</em>
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
