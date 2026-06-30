"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { BorderBeam } from "@/components/ui/border-beam";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Luxury Dental Clinic",
    category: "Healthcare",
    result: "+42% appointment requests",
    gradient: "from-blue-600 via-cyan-500 to-slate-900",
  },
  {
    title: "Elite Roofing Company",
    category: "Home Services",
    result: "+68% lead form submissions",
    gradient: "from-orange-600 via-amber-500 to-slate-900",
  },
  {
    title: "Modern Restaurant",
    category: "Hospitality",
    result: "+35% online reservations",
    gradient: "from-rose-600 via-pink-500 to-slate-900",
  },
  {
    title: "Premium Real Estate",
    category: "Real Estate",
    result: "+51% property inquiries",
    gradient: "from-violet-600 via-indigo-500 to-slate-900",
  },
  {
    title: "Law Firm Website",
    category: "Legal",
    result: "+29% consultation bookings",
    gradient: "from-emerald-600 via-teal-500 to-slate-900",
  },
  {
    title: "Fitness Studio",
    category: "Fitness",
    result: "+44% membership sign-ups",
    gradient: "from-fuchsia-600 via-purple-500 to-slate-900",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Portfolio"
          title={
            <>
              Work that{" "}
              <span className="text-blue-400">drives real results</span>
            </>
          }
          description="Concept projects showcasing how we design for trust, clarity, and conversion across industries US business owners operate in."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-card/30"
            >
              {index === 0 && (
                <BorderBeam
                  size={120}
                  duration={8}
                  colorFrom="#3b82f6"
                  colorTo="#8b5cf6"
                />
              )}

              <div
                className={cn(
                  "relative h-48 bg-linear-to-br transition-transform duration-500 group-hover:scale-[1.02]",
                  project.gradient
                )}
              >
                <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {project.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-emerald-400/90">
                  {project.result}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors group-hover:text-white"
                >
                  View concept
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
