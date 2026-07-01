"use client";

import { motion } from "framer-motion";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Strategic Discovery (1-2 days)",
    desc: "Market research, buyer psychology, competitive analysis. We build on solid strategy so every design decision drives revenue, not guesswork.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Revenue-Focused Design (2-3 days)",
    desc: "High-impact UI built for conversions. You see everything before code. No surprises, no endless iterations. Strategic clarity at every step.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Premium Development (2-4 days)",
    desc: "Production-grade code. Lightning-fast performance, perfect scores on Core Web Vitals, SEO-optimized architecture, security hardened from day one.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Optimization (Ongoing)",
    desc: "Live in days, not months. We deploy with optimization already baked in, plus 30 days of hands-on support to maximize early performance.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-cyan-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[600px] h-[500px] rounded-full bg-blue-600/[0.02] blur-[120px]" />
      </div>
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="relative mx-auto max-w-7xl px-6 space-y-20">
        <SectionHeader
          label="Process"
          title={
            <>
              From Strategy to Revenue in{" "}
              <span className="text-blue-400">7-14 Days</span>
            </>
          }
          description="A battle-tested system designed for speed, clarity, and results. No surprises, no endless revisions, no disappearing act."
        />

        <div className="relative">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  viewport={{ once: true }}
                  className="group relative"
                  whileHover={{ y: -3 }}
                >
                  <div className="relative rounded-xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-7 transition-all duration-700 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/15 hover:bg-white/[0.08]">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8">
                        <Icon className="h-4 w-4 text-blue-300" />
                      </div>
                      <span className="text-xs font-bold text-zinc-500">{step.step}</span>
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
