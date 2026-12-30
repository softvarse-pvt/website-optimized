import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Technologies } from "@/components/sections/technologies";
import { Process } from "@/components/sections/process";
import { CTA } from "@/components/sections/cta";
import {
  OrganizationSchema,
  LocalBusinessSchema,
  WebSiteSchema,
  ServiceSchema,
} from "@/components/seo/schema-markup";

// Split heavy interactive below-the-fold client bundles while preserving SSR HTML for SEO
const Services = dynamic(() =>
  import("@/components/sections/services").then((m) => m.Services)
);
const EngagementModels = dynamic(() =>
  import("@/components/sections/engagement-models").then((m) => m.EngagementModels)
);
const WhyChooseUs = dynamic(() =>
  import("@/components/sections/why-choose-us").then((m) => m.WhyChooseUs)
);
const Industries = dynamic(() =>
  import("@/components/sections/industries").then((m) => m.Industries)
);
const Portfolio = dynamic(() =>
  import("@/components/sections/portfolio").then((m) => m.Portfolio)
);
const Testimonials = dynamic(() =>
  import("@/components/sections/testimonials").then((m) => m.Testimonials)
);
const FAQ = dynamic(() =>
  import("@/components/sections/faq").then((m) => m.FAQ)
);
const Contact = dynamic(() =>
  import("@/components/sections/contact").then((m) => m.Contact)
);

export default function Home() {
  return (
    <>
      <OrganizationSchema />
      <LocalBusinessSchema />
      <WebSiteSchema />
      <ServiceSchema />
      <Navbar />
      <main id="main-content" className="flex flex-col flex-1">
        <Hero />
        <About />
        <Services />
        <Technologies />
        <EngagementModels />
        <WhyChooseUs />
        <Industries />
        <Process />
        <Portfolio />
        <Testimonials />
        <CTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
