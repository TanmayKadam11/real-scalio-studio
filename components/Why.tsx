"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Clock3,
  Cpu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

const features = [
  {
    icon: Cpu,
    title: "AI-Powered Workflow",
    desc: "We use modern tools to ship faster without cutting corners on quality or polish.",
    className: "lg:col-span-2",
    gradient: "from-blue-600/40 via-indigo-600/20 to-transparent",
  },
  {
    icon: TrendingUp,
    title: "Built to Convert",
    desc: "Every section is designed to drive calls, form fills, and bookings — not just look good.",
    className: "lg:col-span-1",
    gradient: "from-violet-600/40 via-purple-600/20 to-transparent",
  },
  {
    icon: Clock3,
    title: "Fast Turnaround",
    desc: "Most projects launch in days, not months. You stay competitive while competitors stall.",
    className: "lg:col-span-1",
    gradient: "from-cyan-600/40 via-blue-600/20 to-transparent",
  },
  {
    icon: ShieldCheck,
    title: "Performance & SEO",
    desc: "Core Web Vitals, mobile-first design, and technical SEO handled from day one.",
    className: "lg:col-span-1",
    gradient: "from-emerald-600/40 via-teal-600/20 to-transparent",
  },
  {
    icon: Sparkles,
    title: "Premium Aesthetics",
    desc: "Design quality inspired by Linear, Stripe, and Apple — so you look like the market leader.",
    className: "lg:col-span-1",
    gradient: "from-amber-600/40 via-orange-600/20 to-transparent",
  },
  {
    icon: BadgeCheck,
    title: "Post-Launch Support",
    desc: "We don't disappear after go-live. Updates, fixes, and improvements when you need them.",
    className: "lg:col-span-1",
    gradient: "from-rose-600/40 via-pink-600/20 to-transparent",
  },
];

export default function Why() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Why Scalio Studio"
          title={
            <>
              The partner US business owners{" "}
              <span className="text-blue-400">trust to grow</span>
            </>
          }
          description="You get agency-level design and development without agency-level headaches — clear communication, transparent pricing, and results you can measure."
        />

        <BentoGrid className="mt-16 auto-rows-[minmax(12rem,auto)] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                viewport={{ once: true }}
                className={item.className}
              >
                <BentoCard
                  name={item.title}
                  description={item.desc}
                  Icon={Icon}
                  href="#contact"
                  cta="Get started"
                  className="col-span-1 h-full min-h-[12rem] border-white/[0.06] bg-card/50 dark:bg-card/30"
                  background={
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${item.gradient}`}
                    />
                  }
                />
              </motion.div>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
