"use client";

import { motion } from "framer-motion";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery",
    desc: "We learn your business, audience, competitors, and goals — so every design decision supports revenue.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    desc: "Premium UI/UX tailored to your brand. You approve every direction before a single line of code is written.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Development",
    desc: "Fast, secure, mobile-first builds on modern tech. SEO, analytics, and performance are built in from day one.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Support",
    desc: "We deploy, test across devices, and stay available for updates — so your site keeps performing after go-live.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Process"
          title={
            <>
              From first call to{" "}
              <span className="text-blue-400">live in days</span>
            </>
          }
          description="A clear, proven process — no surprises, no endless revisions, no ghosting after launch."
        />

        <div className="relative mt-16">
          <div className="absolute top-16 hidden h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="relative rounded-2xl border border-white/[0.06] bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-white/10 hover:bg-card/60">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-xs text-zinc-600">
                        {step.step}
                      </span>
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl",
                          "bg-blue-500/10 ring-1 ring-blue-500/20 transition-all",
                          "group-hover:bg-blue-500/15 group-hover:ring-blue-500/30"
                        )}
                      >
                        <Icon className="text-blue-400" size={18} />
                      </div>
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
