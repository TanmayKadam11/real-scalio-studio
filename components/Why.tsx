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
    title: "Strategic Intelligence Built In",
    desc: "We leverage competitive analysis, buyer psychology, and conversion science to build every element. Your site doesn't just look premium — it performs like a revenue machine.",
    className: "lg:col-span-2",
    gradient: "from-blue-600/40 via-indigo-600/20 to-transparent",
  },
  {
    icon: TrendingUp,
    title: "Revenue-First Design",
    desc: "Every pixel, every word, every interaction serves one purpose: moving prospects toward a yes. Design is the strategy, not just the wrapper.",
    className: "lg:col-span-1",
    gradient: "from-violet-600/40 via-purple-600/20 to-transparent",
  },
  {
    icon: Clock3,
    title: "Fastest Time to Revenue",
    desc: "Launch in 7-14 days, not months. While competitors are still planning, you're capturing market share and converting leads.",
    className: "lg:col-span-1",
    gradient: "from-cyan-600/40 via-blue-600/20 to-transparent",
  },
  {
    icon: ShieldCheck,
    title: "Competitive Technical Edge",
    desc: "Lightning-fast performance, perfect Core Web Vitals, mobile mastery, and SEO optimization from day one. Your technical foundation is your competitive advantage.",
    className: "lg:col-span-1",
    gradient: "from-emerald-600/40 via-teal-600/20 to-transparent",
  },
  {
    icon: Sparkles,
    title: "World-Class Brand Presentation",
    desc: "Design caliber that positions you as the premium choice in your market. Built with the same aesthetic principles as Linear, Stripe, and Apple.",
    className: "lg:col-span-1",
    gradient: "from-amber-600/40 via-orange-600/20 to-transparent",
  },
  {
    icon: BadgeCheck,
    title: "Partnership, Not Disappearance",
    desc: "We stay invested in your success with dedicated post-launch support, optimization recommendations, and continuous improvement cycles.",
    className: "lg:col-span-1",
    gradient: "from-rose-600/40 via-pink-600/20 to-transparent",
  },
];

export default function Why() {
  return (
    <section id="why" className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[600px] h-[400px] rounded-full bg-emerald-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-teal-600/[0.02] blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Why Scalio Studio"
          title={
            <>
              Why High-Performing Businesses{" "}
              <span className="text-blue-400">Choose Us</span>
            </>
          }
          description="We combine strategic thinking, premium design, and revenue obsession. You get results-driven partners, not order-takers."
        />

        <BentoGrid className="mt-16 auto-rows-[minmax(14rem,auto)] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                viewport={{ once: true }}
                className={item.className}
                whileHover={{ y: -3 }}
              >
                <BentoCard
                  name={item.title}
                  description={item.desc}
                  Icon={Icon}
                  href="#contact"
                  cta="Learn more"
                  className="col-span-1 h-full min-h-[14rem] border-white/[0.12] bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.01] dark:bg-card/30 transition-all duration-700 hover:border-white/25 hover:shadow-2xl hover:shadow-blue-500/20"
                  background={
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${item.gradient} opacity-70`}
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
