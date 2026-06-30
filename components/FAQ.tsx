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
    q: "How long does it take to build a website?",
    a: "Most Launch and Growth projects go live within 5–14 business days. Scale projects typically take 2–4 weeks depending on scope. We give you a clear timeline before work begins.",
  },
  {
    q: "Do you work with businesses outside my industry?",
    a: "Yes. We've designed for healthcare, home services, legal, real estate, hospitality, fitness, and more. Our process adapts to your market — we research your competitors and customers before designing.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Absolutely. Every site is mobile-first and tested across phones, tablets, and desktops. Over 60% of your visitors are likely on mobile — we design for that reality.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Every package includes post-launch support. Growth includes 14 days, Scale includes 30 days of priority support. We also offer ongoing maintenance plans for updates and improvements.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. Many clients come to us with outdated sites that don't convert. We can redesign while preserving your SEO equity, or rebuild from scratch for a fresh start.",
  },
  {
    q: "What makes Scalio Studio different from other agencies?",
    a: "We combine premium design quality (think Linear or Stripe-level polish) with AI-powered efficiency — so you get agency results at a fraction of typical agency timelines and cost.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader
          label="FAQ"
          title="Questions business owners ask us"
          description="Straight answers — no jargon, no runaround."
        />

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-12 rounded-2xl border border-white/[0.06] bg-card/30 px-2"
        >
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="border-white/[0.06] px-4"
            >
              <AccordionTrigger className="py-5 text-base font-medium text-white hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-zinc-400">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
