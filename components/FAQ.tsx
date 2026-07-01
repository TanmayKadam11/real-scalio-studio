"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How quickly will I see results?",
    a: "Results vary by industry and current traffic. Most clients see improved form submissions and inquiries within 2-4 weeks. The timeline depends on your market conditions and how you drive traffic.",
  },
  {
    q: "Is your pricing really a one-time fee?",
    a: "Yes. You own the website completely. No monthly subscriptions or mandatory ongoing fees. Optional $500/month support is available for updates and optimization, but entirely optional.",
  },
  {
    q: "What if I'm not happy with the website?",
    a: "All packages include revision support during the agreed-upon timeframe. We focus on getting it right the first time, with clear communication throughout the process.",
  },
  {
    q: "Can you guarantee more leads?",
    a: "No single vendor can guarantee market results. We can guarantee strategic design, technical excellence, and clear communication. Real results depend on your industry, pricing, and traffic.",
  },
  {
    q: "What's included in post-launch support?",
    a: "Launch (5 days): Bug fixes and minor updates. Growth (14 days): Updates, optimization, analytics review. Scale (30 days): Full support including optimization recommendations and training.",
  },
  {
    q: "Do you charge extra for AI automation?",
    a: "No. AI chatbots and lead capture are included in Growth and Scale packages. Launch gets basic lead forms. Everything's included in the one-time project fee.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full bg-purple-600/[0.02] blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/[0.015] blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeader
          label="FAQ"
          title="Questions business owners ask us"
          description="Straight answers — no jargon, no runaround."
        />

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-12 rounded-2xl border border-white/[0.15] bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.01] backdrop-blur-xl px-2 shadow-xl shadow-blue-500/15"
        >
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="border-white/[0.1] px-4 transition-all duration-500 hover:bg-white/[0.04]"
            >
              <AccordionTrigger className="py-6 text-base font-semibold text-white hover:no-underline transition-colors hover:text-blue-300">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-relaxed text-zinc-300">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
