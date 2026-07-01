"use client";

import { motion } from "framer-motion";
import { Bot, Globe, LineChart, Smartphone, Zap } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { MagicCard } from "@/components/ui/magic-card";

const services = [
  {
    icon: Globe,
    title: "Premium Business Websites",
    desc: "Custom-built sites designed for your buyers. Clear messaging, strategic calls-to-action, and conversion-focused design. Built to perform better than template alternatives.",
    gradientFrom: "#3b82f6",
    gradientTo: "#6366f1",
  },
  {
    icon: Bot,
    title: "AI Lead Capture Systems",
    desc: "Intelligent chatbots and automated lead qualification working 24/7. Captures inquiries instantly and qualifies leads based on your criteria. Included in Growth & Scale plans.",
    gradientFrom: "#8b5cf6",
    gradientTo: "#a855f7",
  },
  {
    icon: Smartphone,
    title: "Performance Landing Pages",
    desc: "Conversion-focused landing pages built on strategy and user behavior. Designed to attract the right visitors and turn them into leads. Clear offer, minimal friction.",
    gradientFrom: "#06b6d4",
    gradientTo: "#3b82f6",
  },
  {
    icon: LineChart,
    title: "Conversion Optimization",
    desc: "Data-driven improvements to your site's performance. Better user experience, clearer value propositions, and strategic CTAs. Results improve over time with optimization.",
    gradientFrom: "#10b981",
    gradientTo: "#06b6d4",
  },
  {
    icon: Zap,
    title: "Technical Excellence",
    desc: "Fast-loading, mobile-first sites built on modern tech. Proper SEO foundation, analytics tracking, and security. Your technical setup won't hold you back.",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 right-1/3 w-[600px] h-[400px] rounded-full bg-violet-600/[0.03] blur-[140px]" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/[0.02] blur-[120px]" />
      </div>
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="relative mx-auto max-w-7xl px-6 space-y-20">
        <div>
          <SectionHeader
            label="Services"
            title={
              <>
                The Complete System to{" "}
                <span className="text-blue-400">Dominate Your Market</span>
              </>
            }
            description="Website design, AI automation, and conversion optimization. Everything high-performing businesses need to scale predictably."
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isWide = index === 0 || index === 3;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
                viewport={{ once: true }}
                className={isWide ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <MagicCard
                  className="h-full rounded-xl transition-all duration-300"
                  gradientFrom={service.gradientFrom}
                  gradientTo={service.gradientTo}
                  gradientColor="#1e293b"
                  gradientOpacity={0.3}
                >
                  <div className="flex h-full flex-col p-7">
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-white/8">
                      <Icon className="h-5 w-5 text-blue-300" />
                    </div>
                    <h3 className="text-base font-semibold text-white">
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
