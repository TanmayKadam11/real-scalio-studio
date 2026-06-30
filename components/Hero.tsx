"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Globe,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { AuroraText } from "@/components/ui/aurora-text";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

const stats = [
  { value: "50+", label: "Projects delivered" },
  { value: "98%", label: "Client satisfaction" },
  { value: "7 days", label: "Avg. launch time" },
];

const trustedBy = [
  "Dental",
  "Home Services",
  "Legal",
  "Real Estate",
  "Hospitality",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.1,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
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
      custom={4}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="relative mx-auto mt-16 w-full max-w-5xl sm:mt-20 lg:mt-24"
    >
      {/* Glow behind mockup */}
      <div className="pointer-events-none absolute -inset-8 rounded-3xl bg-linear-to-b from-blue-500/20 via-violet-500/10 to-transparent blur-3xl sm:-inset-12" />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
        style={{ perspective: "1200px" }}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-xl sm:rounded-2xl",
            "border border-white/[0.08] bg-zinc-950/60 shadow-2xl shadow-black/50",
            "backdrop-blur-2xl",
            "lg:[transform:rotateX(4deg)_rotateY(-2deg)]"
          )}
        >
          <BorderBeam
            size={180}
            duration={10}
            colorFrom="#3b82f6"
            colorTo="#a78bfa"
            borderWidth={1}
          />

          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3 sm:px-5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 sm:h-3 sm:w-3" />
            </div>
            <div className="flex flex-1 items-center justify-center">
              <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 backdrop-blur-md">
                <Globe className="h-3 w-3 shrink-0 text-zinc-500" />
                <span className="truncate text-[11px] text-zinc-500 sm:text-xs">
                  yourbusiness.com
                </span>
              </div>
            </div>
            <div className="hidden h-3 w-12 sm:block" />
          </div>

          {/* Dashboard body */}
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] lg:grid-cols-[160px_1fr]">
            {/* Sidebar — hidden on smallest screens, compact on sm+ */}
            <aside className="hidden border-r border-white/[0.04] bg-white/[0.01] p-4 sm:block">
              <div className="mb-6 flex items-center gap-2">
                <div className="h-6 w-6 rounded-md bg-linear-to-br from-blue-500 to-violet-600" />
                <span className="text-xs font-medium text-zinc-300">Dashboard</span>
              </div>
              <nav className="space-y-1">
                {["Overview", "Analytics", "Leads", "Settings"].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={cn(
                        "rounded-md px-2.5 py-1.5 text-[11px]",
                        i === 0
                          ? "bg-white/[0.06] font-medium text-white"
                          : "text-zinc-500"
                      )}
                    >
                      {item}
                    </div>
                  )
                )}
              </nav>
            </aside>

            {/* Main content */}
            <div className="p-4 sm:p-5 lg:p-6">
              <div className="mb-4 flex items-center justify-between sm:mb-5">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 sm:text-xs">
                    Performance
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                    This month
                  </p>
                </div>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 sm:text-xs">
                  Live
                </span>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {kpis.map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2 backdrop-blur-sm sm:p-3"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-3 w-3 text-blue-400 sm:h-3.5 sm:w-3.5" />
                        <span className="text-[9px] font-medium text-emerald-400 sm:text-[10px]">
                          {kpi.change}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold tracking-tight text-white sm:mt-2 sm:text-lg">
                        {kpi.value}
                      </p>
                      <p className="mt-0.5 hidden truncate text-[9px] text-zinc-500 sm:block sm:text-[10px]">
                        {kpi.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Chart + activity */}
              <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-5 sm:gap-3">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 sm:col-span-3 sm:p-4">
                  <p className="text-[10px] font-medium text-zinc-400 sm:text-xs">
                    Traffic growth
                  </p>
                  <div className="mt-3 flex h-16 items-end gap-1 sm:h-20 sm:gap-1.5">
                    {chartHeights.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          duration: 0.8,
                          delay: 0.6 + i * 0.05,
                          ease: [0.21, 0.47, 0.32, 0.98],
                        }}
                        className="flex-1 rounded-sm bg-linear-to-t from-blue-600/80 to-blue-400/40"
                      />
                    ))}
                  </div>
                </div>

                <div className="hidden rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 sm:col-span-2 sm:block sm:p-4">
                  <p className="text-xs font-medium text-zinc-400">
                    Recent leads
                  </p>
                  <div className="mt-3 space-y-2">
                    {[
                      "New consultation request",
                      "Quote form submitted",
                      "Booking confirmed",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[10px] text-zinc-400"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating glass cards — desktop only */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute -left-4 top-1/4 hidden rounded-xl border border-white/10 bg-zinc-950/70 px-3 py-2.5 shadow-xl backdrop-blur-xl lg:block"
      >
        <p className="text-[10px] text-zinc-500">Page speed</p>
        <p className="text-sm font-semibold text-emerald-400">98/100</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute -right-2 top-1/3 hidden rounded-xl border border-white/10 bg-zinc-950/70 px-3 py-2.5 shadow-xl backdrop-blur-xl lg:block"
      >
        <p className="text-[10px] text-zinc-500">New lead</p>
        <p className="flex items-center gap-1 text-sm font-semibold text-white">
          Just now
          <ArrowUpRight className="h-3 w-3 text-blue-400" />
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background layers */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatedGridPattern
          numSquares={50}
          maxOpacity={0.12}
          duration={4}
          repeatDelay={0.8}
          className="fill-blue-500/15 stroke-white/[0.03]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/90 to-background" />
        <div className="absolute top-1/4 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/[0.06] blur-[100px]" />
        <div className="absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.04] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        {/* Copy block */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md sm:px-4 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Premium web studio for US businesses
            </div>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:mt-8 sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            The website your
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            competitors wish they had.
            <br />
            <AuroraText
              colors={["#60a5fa", "#818cf8", "#c084fc", "#38bdf8"]}
              speed={0.8}
            >
              Built to convert.
            </AuroraText>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg sm:leading-8"
          >
            Scalio Studio crafts premium websites and AI automations for US
            business owners — designed like a SaaS product, optimized to turn
            visitors into paying customers.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-center sm:gap-4"
          >
            <ShimmerButton
              shimmerColor="#93c5fd"
              background="linear-gradient(135deg, #2563eb 0%, #6366f1 100%)"
              borderRadius="12px"
              className="w-full px-7 py-3.5 text-sm font-medium shadow-lg shadow-blue-600/20 sm:w-auto sm:px-8"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Start Your Project
            </ShimmerButton>

            <button
              type="button"
              className={cn(
                "group flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-medium",
                "border border-white/[0.08] bg-white/[0.04] text-zinc-200",
                "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md",
                "transition-all duration-300 hover:border-white/15 hover:bg-white/[0.07]",
                "sm:w-auto sm:px-8"
              )}
              onClick={() =>
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Our Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Browser / dashboard mockup */}
        <HeroDashboard />

        {/* Stats strip */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/[0.06] pt-8 sm:mt-16 sm:gap-6 sm:pt-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-semibold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Trusted by */}
        <motion.div
          custom={6}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 text-center sm:mt-12"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600 sm:text-xs">
            Trusted across industries
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-400 sm:text-sm"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
