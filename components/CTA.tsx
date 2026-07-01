"use client";

import { motion } from "framer-motion";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-blue-600/[0.03] blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[400px] rounded-full bg-indigo-600/[0.02] blur-[120px]" />
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.15] bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.01] px-6 py-16 text-center sm:px-12 sm:py-28 shadow-2xl shadow-blue-500/20"
        >

          <div className="relative z-10 space-y-6 sm:space-y-8">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              While you wait to redesign, competitors are
              <br />
              <span className="text-blue-400">capturing your market share</span>
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              High-performing businesses don't wait. They invest in strategic websites that convert cold traffic into revenue. Get a free market assessment and see exactly what you're leaving on the table.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 pt-2"
            >
              <ShimmerButton
                shimmerColor="#93c5fd"
                background="linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                borderRadius="12px"
                className="w-full px-10 py-3.5 text-base font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-shadow sm:w-auto"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get Your Free Market Assessment
              </ShimmerButton>
              <motion.a
                href="#pricing"
                whileHover={{ gap: "6px", x: 2 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="flex items-center gap-2 text-base font-semibold text-zinc-300 transition-colors duration-300 hover:text-white"
              >
                View pricing
                <motion.span whileHover={{ x: 2 }} transition={{ duration: 0.3 }}>→</motion.span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
