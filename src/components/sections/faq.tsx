"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQSchema } from "../seo/schema-markup";

const faqs = [
  {
    question: "Who owns the source code and intellectual property (IP)?",
    answer: "You retain 100% full ownership of the source code, databases, design assets, and intellectual property developed for your project. Upon completion of milestone terms, we transfer all repository access, design files, and documentation to your organization. This is guaranteed in our written service agreement."
  },
  {
    question: "Can I hire dedicated developers or augment my existing engineering team?",
    answer: "Yes! We offer dedicated developer hiring and team augmentation models. You can hire pre-vetted full-stack React, Next.js, Node.js, and cloud engineers from Softvarse on a monthly or sprint basis. They integrate directly into your internal workflow, join your daily standups, and work under your technical direction."
  },
  {
    question: "Can Softvarse build an MVP or proof of concept for my startup?",
    answer: "Yes, MVP development is one of our core specialties. We help founders validate business concepts, user experience, and market feasibility within a fast-track 4 to 8-week timeline. We focus on core high-value features with investor-grade architecture, enabling you to test with early users and raise seed capital."
  },
  {
    question: "How do you protect project data and confidentiality?",
    answer: "We sign a comprehensive Non-Disclosure Agreement (NDA) before any project discussions begin. We adhere to industry-standard data security practices, role-based access control, encrypted development environments, and secure code repositories to ensure your proprietary ideas and data remain strictly confidential."
  },
  {
    question: "Do you provide custom software development services in Indore?",
    answer: "Yes! Softvarse Solutions is a premier custom software and web development company headquartered in Indore, Madhya Pradesh. We build custom web applications, SaaS platforms, CRM systems, and ERP solutions for startups and enterprises across India and globally."
  },
  {
    question: "What technologies does Softvarse specialize in?",
    answer: "We specialize in modern technologies including React JS, Next.js, Node.js, TypeScript, PostgreSQL, MongoDB, Redis, Docker, and AWS. We also implement modern AI capabilities like LLM fine-tuning, autonomous AI agents, and RAG pipelines for businesses looking to modernize with artificial intelligence."
  },
  {
    question: "What is the cost of building custom software or a web application?",
    answer: "Costs depend on feature requirements, system architecture, and integrations. A focused MVP or web portal typically starts around ₹30,000–₹80,000, while complex SaaS platforms, CRM systems, or enterprise ERPs range from ₹1,50,000 to ₹10,00,000+. We offer transparent Fixed-Price and Time & Material estimates with zero hidden fees."
  },
  {
    question: "What kind of post-launch warranty and SLA support do you provide?",
    answer: "Every project comes with 30 days of complimentary post-launch support covering bug fixing, performance monitoring, and server deployment checks. For ongoing needs, we provide flexible annual maintenance contracts (AMC) and SLA-backed support packages for continuous feature development and security updates."
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto" style={{ background: "linear-gradient(135deg, #f8fbff 0%, #ffffff 100%)" }}>
      <FAQSchema faqs={faqs} />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-[90px]" style={{ background: "rgba(0,119,255,0.08)" }} />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc]">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading mb-4 sm:mb-5" style={{ color: "#0d1f5c" }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-medium">
            Find answers to common questions about our software development services, IP ownership, pricing, and process.
          </p>
        </div>

        <Accordion className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl px-4 sm:px-6 transition-all duration-300 bg-white/95 border border-blue-500/15 shadow-xs"
            >
              <AccordionTrigger className="text-left hover:no-underline font-bold text-sm sm:text-base py-4 sm:py-5 transition-colors" style={{ color: "#0d1f5c" }}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-xs sm:text-sm leading-relaxed pb-4 sm:pb-5 font-medium">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
