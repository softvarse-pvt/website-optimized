import React from "react";

const BASE_URL = "https://softvarse.in";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Softvarse Solutions",
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/images/logo.png`,
      width: 500,
      height: 200,
    },
    description:
      "Softvarse Solutions is a custom software and web development company in Indore, India, building SaaS platforms, CRM, ERP, React & Next.js web applications, mobile-first PWAs, AI automations, and e-commerce solutions for India and international clients.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    areaServed: ["India", "United States", "United Kingdom", "Australia", "Canada"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91 89897 91230",
        email: "softvarse@gmail.com",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: ["https://www.linkedin.com/company/softvarse-solutions/"],
    knowsAbout: [
      "Custom Software Development",
      "SaaS Development",
      "Web Application Development",
      "Mobile App Development",
      "AI & Automation Solutions",
      "CRM Development",
      "ERP Development",
      "E-commerce Development",
      "UI/UX Design",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${BASE_URL}/#localbusiness`,
    name: "Softvarse Solutions",
    image: `${BASE_URL}/images/logo.png`,
    email: "softvarse@gmail.com",
    telephone: "+91 89897 91230",
    url: BASE_URL,
    description:
      "Custom software development company in Indore offering web development, SaaS, CRM, ERP, AI automation, e-commerce, and mobile app development services.",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      postalCode: "452001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.7196,
      longitude: 75.8577,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: ["India", "United States", "United Kingdom", "Australia", "Canada"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Development Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development", url: `${BASE_URL}/services/custom-software-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SaaS Development", url: `${BASE_URL}/services/saas-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Application Development", url: `${BASE_URL}/services/web-application-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development", url: `${BASE_URL}/services/mobile-app-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Development and Automation", url: `${BASE_URL}/services/ai-development-and-automation` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM and ERP Development", url: `${BASE_URL}/services/crm-and-erp-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce Development", url: `${BASE_URL}/services/ecommerce-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design", url: `${BASE_URL}/services/ui-ux-design` } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: "Softvarse Solutions",
    description: "Custom Software & Web Development Company in Indore, India",
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Software Development",
    provider: {
      "@id": `${BASE_URL}/#organization`,
    },
    name: "Custom Software Development Services",
    description:
      "End-to-end custom software development including web apps, SaaS platforms, CRM, ERP, AI automations, e-commerce, UI/UX design, and mobile-first applications.",
    areaServed: ["India", "United States", "United Kingdom", "Australia", "Canada"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Development Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development", url: `${BASE_URL}/services/custom-software-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SaaS Platform Development", url: `${BASE_URL}/services/saas-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Application Development", url: `${BASE_URL}/services/web-application-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development", url: `${BASE_URL}/services/mobile-app-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Development and Automation", url: `${BASE_URL}/services/ai-development-and-automation` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM and ERP Development", url: `${BASE_URL}/services/crm-and-erp-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce Development", url: `${BASE_URL}/services/ecommerce-development` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design", url: `${BASE_URL}/services/ui-ux-design` } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceDetailSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType: name,
    provider: {
      "@id": `${BASE_URL}/#organization`,
    },
    areaServed: ["India", "United States", "United Kingdom", "Australia", "Canada"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
