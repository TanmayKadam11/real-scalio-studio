"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Launch",
    price: "$2,499",
    period: "one-time",
    description: "Your fastest path to online credibility. 1-page authority site with lead capture built in. Typical delivery: 10-14 days.",
    popular: false,
    features: [
      "Custom brand-aligned website",
      "Mobile-first responsive design",
      "Lead capture & email integration",
      "SEO foundation with on-page optimization",
      "Google Analytics setup & tracking",
      "Typical 10-14 day delivery",
    ],
  },
  {
    name: "Growth",
    price: "$4,999",
    period: "one-time",
    description: "Our most popular plan. Multi-page strategic site with AI automation. Designed to attract qualified leads and convert visitors.",
    popular: true,
    features: [
      "Up to 5 conversion-optimized pages",
      "Revenue-focused strategic design",
      "Performance optimization (2.5s load time)",
      "AI chatbot with lead qualification",
      "Advanced CRM & form automation",
      "14 days priority support included",
    ],
  },
  {
    name: "Scale",
    price: "$9,999",
    period: "one-time",
    description: "Enterprise-grade platform for serious growth. Unlimited pages, complex automation, full marketing tech stack.",
    popular: false,
    features: [
      "Unlimited custom pages",
      "Multi-workflow AI automation",
      "Payment gateway & booking systems",
      "SEO strategy + content calendar",
      "Monthly conversion optimization cycles",
      "30 days white-glove support & strategy",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full bg-violet-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[500px] rounded-full bg-indigo-600/[0.02] blur-[120px]" />
      </div>
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="relative mx-auto max-w-7xl px-6 space-y-20">
        <div>
          <SectionHeader
            label="Pricing"
            title={
              <>
                Predictable Pricing for{" "}
                <span className="text-blue-400">Clear ROI</span>
              </>
            }
            description="One-time investment. No recurring fees. Transparent pricing designed around your growth stage."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className="relative"
              whileHover={plan.popular ? { y: -6 } : { y: -2 }}
            >
              <MagicCard
                className={cn(
                  "h-full rounded-2xl transition-all duration-700 border",
                  plan.popular && "ring-1 ring-blue-500/40 shadow-2xl shadow-blue-500/25 border-white/[0.15]",
                  !plan.popular && "border-white/[0.1]"
                )}
                gradientFrom={plan.popular ? "#3b82f6" : "#334155"}
                gradientTo={plan.popular ? "#8b5cf6" : "#475569"}
                gradientColor="#0f172a"
                gradientOpacity={plan.popular ? 0.4 : 0.3}
              >
                <div className="relative flex h-full flex-col p-6 sm:p-8">
                  {plan.popular && (
                    <span className="mb-4 w-fit rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300 ring-1 ring-blue-500/25">
                      Most popular
                    </span>
                  )}

                  <h3 className="text-xl font-semibold text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{plan.description}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-zinc-500">{plan.period}</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          strokeWidth={2.5}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <ShimmerButton
                    shimmerColor={plan.popular ? "#93c5fd" : "#64748b"}
                    background={
                      plan.popular
                        ? "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                        : "rgba(255,255,255,0.06)"
                    }
                    borderRadius="12px"
                    className={cn(
                      "mt-8 w-full py-3 text-sm font-medium",
                      !plan.popular && "border border-white/10"
                    )}
                    onClick={() =>
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Get Started
                  </ShimmerButton>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-zinc-500">
          Need something custom?{" "}
          <a
            href="#contact"
            className="text-blue-400 underline-offset-4 hover:underline"
          >
            Book a free strategy call
          </a>{" "}
          and we&apos;ll build a tailored proposal.
        </p>
      </div>
    </section>
  );
}
