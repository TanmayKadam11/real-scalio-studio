"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Flux AI",
    category: "Advanced",
    image: "/projects/flux-ai-dashboard.png",
    result: "AI Automation Platform for modern businesses.",
    status: "LIVE",
    live: "https://flux-ai-dusky.vercel.app/",
    github: "https://github.com/TanmayKadam11/flux-ai",
    gradient: "from-violet-600 via-indigo-500 to-slate-900",
    mockupElements: { chart: false, ctaBtn: false, testimonial: false },
  },
  {
    title: "Restaurant Website",
    category: "Standard",
    result: "Coming Soon",
    status: "COMING",
    live: "",
    github: "",
    gradient: "from-rose-600 via-pink-500 to-slate-900",
    mockupElements: { chart: false, ctaBtn: false, testimonial: true },
  },
  {
    title: "Roofing Company",
    category: "Premium",
    result: "Coming Soon",
    status: "COMING",
    live: "",
    github: "",
    gradient: "from-orange-600 via-amber-500 to-slate-900",
    mockupElements: { chart: false, ctaBtn: false, testimonial: false },
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-blue-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[500px] rounded-full bg-cyan-600/[0.02] blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 space-y-20">
        <div>
          <SectionHeader
            label="Portfolio"
            title={
              <>
                Featured{" "}
                <span className="text-blue-400">Portfolio Projects</span>
              </>
            }
            description="A selection of premium websites and applications we've built. More industry-specific case studies are being added as our portfolio grows."
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-sm transition-all duration-700 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/20"
            >

              {/* Browser Chrome */}
              <div className="border-b border-white/[0.08] bg-gradient-to-r from-white/[0.04] to-white/[0.01] px-4 py-2 flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-red-500/50" />
                <div className="h-1.5 w-1.5 rounded-full bg-yellow-500/50" />
                <div className="h-1.5 w-1.5 rounded-full bg-green-500/50" />
              </div>

              {/* Mockup Content */}
              <motion.div
                className={cn(
                  "relative h-56 bg-linear-to-br",
                  project.gradient
                )}
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                  />
                )}
                <div
                  className={`absolute inset-0 ${
                    project.image
                    ? "bg-black/20"
                    : "bg-linear-to-t from-card via-transparent to-transparent"
                  }`}
                />

                {/* Category Badge */}
                <div className="absolute top-4 right-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {project.category}
                    <div
                      className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${
                        project.status === "LIVE"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                        : "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {project.status}
                  </div>
                </div>

                {/* Mockup Elements */}
                {project.mockupElements.chart && (
                  <div className="absolute bottom-4 left-4 flex gap-1">
                    {[40, 60, 45, 70, 55].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 rounded-t-sm bg-white/40"
                        style={{ height: `${h}%`, maxHeight: "24px" }}
                      />
                    ))}
                  </div>
                )}

               
                {project.mockupElements.testimonial && (
                  <div className="absolute bottom-4 left-4 text-xs text-white/60">
                    ★★★★★
                  </div>
                )}
              </motion.div>

              {/* Card Content */}
              <div className="p-6 sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight text-white leading-snug">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-emerald-400/95">
                  {project.result}
                </p>
                  {project.status === "LIVE" ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-white transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="mt-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400">
                      Coming Soon
                    </span>
                  )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
