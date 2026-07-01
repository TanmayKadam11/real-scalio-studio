"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users, TrendingUp, BarChart3, Zap } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

const stats = [
  { value: "98%", label: "Client satisfaction rate" },
  { value: "<14", label: "Days from strategy to launch" },
  { value: "24/7", label: "AI-powered lead capture" },
];

const trustedBy = [
  "Dental",
  "Home Services",
  "Legal",
  "Real Estate",
  "Hospitality",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.4, 0, 0.2, 1] as const, // Apple cubic-bezier
    },
  }),
};

function HeroDashboard() {
  const kpis = [
    { label: "Monthly visitors", value: "12.4k", change: "+24%", icon: Users },
    { label: "New leads", value: "847", change: "+38%", icon: TrendingUp },
    { label: "Conversion rate", value: "6.2%", change: "+12%", icon: BarChart3 },
  ];

  const chartHeights = [38, 52, 44, 68, 58, 72, 64, 80, 70, 88, 76, 92];

  return (
    <motion.div
      custom={3}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="relative mx-auto mt-6 w-full max-w-5xl"
    >
      {/* Ambient light glow behind dashboard */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 rounded-3xl bg-gradient-radial from-blue-500/15 via-transparent to-transparent blur-3xl opacity-40" />
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
        className="relative"
      >
        {/* Premium browser window with realistic chrome */}
        <div className="relative overflow-hidden rounded-3xl">
          {/* Realistic depth shadow */}
          <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-black/40 pointer-events-none" />
          
          {/* Subtle top reflection */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.08] via-transparent to-transparent pointer-events-none" />
          
          {/* Main dashboard container */}
          <div className="relative border border-white/[0.13] bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-black/[0.05] backdrop-blur-xl">
            
            {/* Browser chrome - realistic */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-6 py-3.5 sm:px-8">
              <div className="flex gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/75 shadow-sm shadow-red-600/40" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/75 shadow-sm shadow-yellow-600/40" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/75 shadow-sm shadow-green-600/40" />
              </div>
              <div className="flex-1 text-center">
                <p className="text-xs text-zinc-500 font-medium tracking-tight">yourbusiness.com</p>
              </div>
              <div className="w-12" />
            </div>

            {/* Dashboard content */}
            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 mb-1.5">
                    Overview
                  </p>
                  <p className="text-lg font-semibold text-white">
                    This month
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-400">
                  Live
                </span>
              </div>

              {/* KPI cards grid */}
              <div className="grid grid-cols-3 gap-3 mb-6 sm:gap-4">
                {kpis.map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <motion.div
                      key={kpi.label}
                      whileHover={{ y: -2 }}
                      className="rounded-lg border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-3 sm:p-4 transition-all duration-400 hover:border-white/18 hover:bg-white/[0.08]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="h-4 w-4 text-blue-400" />
                        <span className="text-xs font-semibold text-emerald-400">
                          {kpi.change}
                        </span>
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {kpi.value}
                      </p>
                      <p className="text-xs text-zinc-600 font-medium mt-0.5">
                        {kpi.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Chart section */}
              <div className="rounded-lg border border-white/[0.09] bg-gradient-to-br from-white/[0.04] to-transparent p-4 sm:p-5 transition-all duration-400 hover:border-white/15">
                <p className="text-xs font-semibold text-zinc-600 mb-4 uppercase tracking-wider">
                  Traffic growth
                </p>
                <div className="flex items-end gap-1.5 h-20">
                  {chartHeights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0, opacity: 0.5 }}
                      animate={{ height: `${h}%`, opacity: 1 }}
                      transition={{
                        duration: 1,
                        delay: 0.7 + i * 0.05,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/85 to-blue-400/60 transition-colors duration-300 hover:from-blue-500 hover:to-blue-300"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating decorative elements - premium UI badges */}
      {/* Speed score */}
      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="absolute -left-6 top-1/3 hidden lg:block"
      >
        <div className="rounded-lg border border-white/[0.12] bg-gradient-to-br from-white/[0.09] to-white/[0.02] backdrop-blur-lg px-4 py-3 shadow-lg shadow-black/20 transition-all duration-400 hover:border-white/20">
          <p className="text-xs text-zinc-600 font-semibold uppercase tracking-wide mb-1">Page Speed</p>
          <p className="text-sm font-bold text-white">98/100</p>
        </div>
      </motion.div>

      {/* New lead notification */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="absolute -right-6 top-2/5 hidden lg:block"
      >
        <div className="rounded-lg border border-white/[0.12] bg-gradient-to-br from-white/[0.09] to-white/[0.02] backdrop-blur-lg px-4 py-3 shadow-lg shadow-black/20 transition-all duration-400 hover:border-white/20">
          <p className="text-xs text-zinc-600 font-semibold uppercase tracking-wide mb-1">New Lead</p>
          <p className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Just now
          </p>
        </div>
      </motion.div>

      {/* Conversion badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="absolute -bottom-8 left-1/3 hidden lg:block"
      >
        <div className="rounded-lg border border-white/[0.12] bg-gradient-to-br from-white/[0.09] to-white/[0.02] backdrop-blur-lg px-4 py-3 shadow-lg shadow-black/20 transition-all duration-400 hover:border-white/20">
          <p className="text-xs text-zinc-600 font-semibold uppercase tracking-wide mb-1">Conversions</p>
          <p className="text-sm font-bold text-white">+12%</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Premium ambient lighting backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full bg-gradient-radial from-blue-600/[0.06] via-blue-600/[0.02] to-transparent blur-3xl opacity-60" />
        {/* Secondary accent */}
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] rounded-full bg-indigo-600/[0.02] blur-2xl opacity-40" />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-radial-gradient opacity-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 sm:pt-40 sm:pb-20 lg:px-8 lg:pt-48 lg:pb-24">
        {/* Content */}
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 flex justify-center"
          >
            <motion.div 
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.05] backdrop-blur-md hover:border-white/20 transition-all duration-300"
            >
              <Zap className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium text-zinc-400">Premium Web Design · US Businesses</span>
            </motion.div>
          </motion.div>

          {/* Headline - Professional typography */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-[-0.02em] text-white mb-6 sm:mb-8"
            style={{ lineHeight: "1.15" }}
          >
            Your Website Should Be Your Best Salesperson
          </motion.h1>

          {/* Subheading */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-base sm:text-lg lg:text-xl text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12 font-medium"
          >
            We design strategic websites for US businesses that earn trust on first visit and turn visitors into clients. Premium design. AI-powered lead capture. Built to perform.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            custom={2.5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-4"
          >
            <ShimmerButton
              shimmerColor="#93c5fd"
              background="linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)"
              borderRadius="8px"
              className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold shadow-lg shadow-blue-600/40 hover:shadow-xl hover:shadow-blue-600/60 transition-all duration-500 hover:scale-105 active:scale-95"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Request Your Free Assessment
            </ShimmerButton>

            <motion.button
              onClick={() =>
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full sm:w-auto group flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-semibold",
                "border border-white/[0.12] bg-white/[0.06] text-white rounded-lg",
                "backdrop-blur-sm transition-all duration-500",
                "hover:border-white/20 hover:bg-white/[0.1] hover:shadow-lg hover:shadow-blue-500/15"
              )}
            >
              See Our Design Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.p
          custom={2.8}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-16 text-center text-xs font-medium uppercase tracking-[0.15em] text-zinc-600 lg:mt-20"
        >
          What your analytics look like after launch
        </motion.p>
        <HeroDashboard />

        {/* Stats section */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-24 sm:mt-28 pt-16 sm:pt-20 border-t border-white/[0.1] relative"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
            {stats.map((stat, idx) => (
              <motion.div 
                key={stat.label} 
                custom={4 + idx * 0.12}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-center"
              >
                <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-zinc-500 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trusted by section */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 sm:mt-24 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 mb-8">
            Industries we design for
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {trustedBy.map((name) => (
              <motion.span
                key={name}
                whileHover={{ color: "rgba(255, 255, 255, 0.7)" }}
                className="text-sm font-semibold text-zinc-500 hover:text-zinc-300 transition-colors cursor-default"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
