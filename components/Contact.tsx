"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@scaliostudio.com",
    href: "mailto:hello@scaliostudio.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "Available after booking",
    href: "#contact",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote • Serving all US time zones",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          label="Contact"
          title={
            <>
              Ready to grow your business{" "}
              <span className="text-blue-400">online?</span>
            </>
          }
          description="Tell us about your business and goals. We'll respond within 24 hours with next steps — no pressure, no hard sell."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-card/30 p-5 transition-colors hover:border-white/10">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 ring-1 ring-blue-500/20">
                    <Icon className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-zinc-200">{item.value}</p>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <div className="rounded-xl border border-white/[0.06] bg-linear-to-br from-blue-500/10 to-violet-500/5 p-6">
              <p className="text-sm font-medium text-white">
                Free 30-minute strategy call
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Walk away with actionable recommendations for your website —
                whether you hire us or not.
              </p>
            </div>
          </div>

          <MagicCard
            className="rounded-2xl lg:col-span-3"
            gradientFrom="#3b82f6"
            gradientTo="#8b5cf6"
            gradientColor="#0f172a"
            gradientOpacity={0.4}
          >
            <form
              className="space-y-5 p-6 sm:p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium text-zinc-400"
                  >
                    Your name
                  </label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    className="border-white/10 bg-white/[0.03] text-white placeholder:text-zinc-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-zinc-400"
                  >
                    Email address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@yourbusiness.com"
                    className="border-white/10 bg-white/[0.03] text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="business"
                  className="mb-2 block text-xs font-medium text-zinc-400"
                >
                  Business name
                </label>
                <Input
                  id="business"
                  placeholder="Your Company LLC"
                  className="border-white/10 bg-white/[0.03] text-white placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium text-zinc-400"
                >
                  Tell us about your project
                </label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="What does your business do? What are you hoping to achieve with a new website?"
                  className="resize-none border-white/10 bg-white/[0.03] text-white placeholder:text-zinc-600"
                />
              </div>

              <ShimmerButton
                type="submit"
                shimmerColor="#93c5fd"
                background="linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                borderRadius="12px"
                className="w-full py-3 text-sm font-medium"
              >
                Send Inquiry
              </ShimmerButton>

              <p className="text-center text-xs text-zinc-500">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
