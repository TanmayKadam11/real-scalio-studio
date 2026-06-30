"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Launch",
    price: "$2,499",
    period: "one-time",
    description: "Perfect for new businesses ready to establish a professional online presence.",
    popular: false,
    features: [
      "Custom 1-page website",
      "Mobile-first responsive design",
      "Contact form & lead capture",
      "Basic SEO setup",
      "Google Analytics integration",
      "5–7 day delivery",
    ],
  },
  {
    name: "Growth",
    price: "$4,999",
    period: "one-time",
    description: "Our most popular package for established businesses ready to scale leads.",
    popular: true,
    features: [
      "Up to 5 custom pages",
      "Premium UI/UX design",
      "Speed & Core Web Vitals optimization",
      "Advanced forms & CRM integration",
      "AI chatbot setup",
      "14 days post-launch support",
    ],
  },
  {
    name: "Scale",
    price: "$9,999",
    period: "one-time",
    description: "Full-service digital presence for businesses that want to dominate their market.",
    popular: false,
    features: [
      "Unlimited pages & sections",
      "Custom AI automation workflows",
      "Online booking & payment systems",
      "Advanced SEO & content strategy",
      "Conversion rate optimization",
      "30 days priority support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Pricing"
          title={
            <>
              Transparent pricing,{" "}
              <span className="text-blue-400">no surprises</span>
            </>
          }
          description="Fixed project pricing designed for US small and mid-size businesses. No hidden fees, no hourly billing anxiety — just clear value and deliverables."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              <MagicCard
                className={cn(
                  "h-full rounded-2xl",
                  plan.popular && "ring-1 ring-blue-500/30"
                )}
                gradientFrom={plan.popular ? "#3b82f6" : "#334155"}
                gradientTo={plan.popular ? "#8b5cf6" : "#475569"}
                gradientColor="#0f172a"
                gradientOpacity={0.5}
              >
                {plan.popular && (
                  <BorderBeam
                    size={100}
                    duration={10}
                    colorFrom="#3b82f6"
                    colorTo="#8b5cf6"
                  />
                )}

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
