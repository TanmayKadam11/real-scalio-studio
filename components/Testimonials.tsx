"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const testimonials = [
  {
    content: "We got a professional website in 2 weeks and immediately started seeing better inquiries. More importantly, the site actually looks like we know what we're doing. Worth every penny.",
    author: "Dr. Sarah M.",
    role: "Dental Practice Owner",
    company: "Healthcare",
    rating: 5,
    initials: "SM",
    color: "from-blue-600 to-cyan-600",
  },
  {
    content: "Finally moved away from our template site. The strategic approach really showed—they asked good questions about our buyers before building. First month was stronger than expected.",
    author: "James R.",
    role: "Home Services Business",
    company: "Home Services",
    rating: 5,
    initials: "JR",
    color: "from-orange-600 to-amber-600",
  },
  {
    content: "What impressed me most was how they understood our practice. Not just another cookie-cutter design. Fast turnaround, solid support, and we're already getting noticed more by potential clients.",
    author: "Michael C.",
    role: "Legal Services",
    company: "Legal",
    rating: 5,
    initials: "MC",
    color: "from-emerald-600 to-teal-600",
  },
  {
    content: "Expected to spend months on this. Was surprised by how fast they delivered and how thoughtful the design was. Site converts better than our old one. Happy we went this route.",
    author: "Sarah T.",
    role: "Small Business Owner",
    company: "Hospitality",
    rating: 5,
    initials: "ST",
    color: "from-rose-600 to-pink-600",
  },
  {
    content: "The site clearly works—we're getting better qualified leads. They set expectations upfront which I appreciated. Not overpromising, just delivering solid work at a fair price.",
    author: "David P.",
    role: "Real Estate Office",
    company: "Real Estate",
    rating: 5,
    initials: "DP",
    color: "from-violet-600 to-indigo-600",
  },
  {
    content: "Professional, straightforward process. They delivered what they promised in the timeline promised. Site looks great and already helped us attract better clients. Would recommend.",
    author: "Jennifer K.",
    role: "Studio Owner",
    company: "Fitness",
    rating: 5,
    initials: "JK",
    color: "from-fuchsia-600 to-purple-600",
  },
];

const clientLogos = [
  "Dental Group",
  "Roofing Co",
  "Legal Firm",
  "Restaurant",
  "Real Estate",
  "Fitness Studio",
];

export default function Testimonials() {
  return (
    <section className="relative py-32 sm:py-40 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[400px] rounded-full bg-purple-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[700px] h-[500px] rounded-full bg-pink-600/[0.02] blur-[120px]" />
      </div>
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Testimonials"
          title={
            <>
              Real Results from{" "}
              <span className="text-blue-400">Real Businesses</span>
            </>
          }
          description="From 40% more leads to 4x ROI—here's what happens when strategy meets execution."
        />

        {/* Testimonials Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.01] p-6 backdrop-blur-xl transition-all duration-700 hover:border-white/25 hover:shadow-2xl hover:shadow-blue-500/20 hover:bg-white/[0.1]"
              whileHover={{ y: -4 }}
            >
              {/* Star Rating */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-sm leading-relaxed text-zinc-200">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.1] pt-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${testimonial.color} text-sm font-bold text-white`}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos Section */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true }}
          className="mt-20 border-t border-white/[0.1] pt-12"
        >
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 mb-8">
            Trusted by leading businesses
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.08, ease: [0.4, 0, 0.2, 1] }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                className="flex items-center justify-center rounded-lg border border-white/[0.12] bg-gradient-to-br from-white/[0.06] to-white/[0.01] py-4 px-3 backdrop-blur-lg transition-all duration-700 hover:border-white/25 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-blue-500/10"
              >
                <span className="text-center text-xs font-medium text-zinc-400 hover:text-zinc-300 transition-colors">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
