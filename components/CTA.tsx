"use client";

import { motion } from "framer-motion";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function CTA() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-linear-to-br from-blue-600/10 via-card/80 to-violet-600/10 px-6 py-14 text-center sm:px-12 sm:py-16"
        >
          <BorderBeam
            size={150}
            duration={12}
            colorFrom="#3b82f6"
            colorTo="#8b5cf6"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)]" />

          <div className="relative">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Your competitors are online.{" "}
              <span className="text-blue-400">Are you standing out?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Join US business owners who chose Scalio Studio for a website
              that builds trust, captures leads, and pays for itself.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ShimmerButton
                shimmerColor="#93c5fd"
                background="linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                borderRadius="12px"
                className="w-full px-8 py-3 text-sm font-medium sm:w-auto"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Book Your Free Strategy Call
              </ShimmerButton>
              <a
                href="#pricing"
                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                View pricing →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
