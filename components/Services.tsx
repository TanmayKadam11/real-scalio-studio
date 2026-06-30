"use client";

import { motion } from "framer-motion";
import { Bot, Globe, LineChart, Smartphone, Zap } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { MagicCard } from "@/components/ui/magic-card";

const services = [
  {
    icon: Globe,
    title: "Business Websites",
    desc: "Custom sites that establish trust, explain your offer clearly, and turn visitors into booked calls and inquiries.",
    gradientFrom: "#3b82f6",
    gradientTo: "#6366f1",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Chatbots, lead capture, and smart workflows that respond instantly so you never miss a potential customer.",
    gradientFrom: "#8b5cf6",
    gradientTo: "#a855f7",
  },
  {
    icon: Smartphone,
    title: "High-Converting Landing Pages",
    desc: "Focused pages built for ads, promotions, and campaigns — optimized to maximize sign-ups and sales.",
    gradientFrom: "#06b6d4",
    gradientTo: "#3b82f6",
  },
  {
    icon: LineChart,
    title: "Conversion Optimization",
    desc: "We refine messaging, layout, and CTAs so your existing traffic generates more revenue without more ad spend.",
    gradientFrom: "#10b981",
    gradientTo: "#06b6d4",
  },
  {
    icon: Zap,
    title: "Speed & SEO",
    desc: "Lightning-fast, mobile-first builds with technical SEO baked in — so Google and your customers both love your site.",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Services"
          title={
            <>
              Everything your business needs to{" "}
              <span className="text-blue-400">win online</span>
            </>
          }
          description="From first impression to final conversion — we handle design, development, and the AI tools that help US businesses scale without hiring a full in-house team."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isWide = index === 0 || index === 3;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={isWide ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <MagicCard
                  className="h-full rounded-2xl"
                  gradientFrom={service.gradientFrom}
                  gradientTo={service.gradientTo}
                  gradientColor="#1e293b"
                  gradientOpacity={0.6}
                >
                  <div className="flex h-full flex-col p-6 sm:p-8">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
                      <Icon className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                      {service.desc}
                    </p>
                  </div>
                </MagicCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
