"use client";

import { useState } from "react";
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
    value: "scaliostudio.ai@gmail.com",
    href: "mailto:scaliostudio.ai@gmail.com",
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
  const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState("");

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setSuccess("");

  const form = e.currentTarget;

  const body = {
    name: (form.elements.namedItem("name") as HTMLInputElement).value,
    email: (form.elements.namedItem("email") as HTMLInputElement).value,
    business: (form.elements.namedItem("business") as HTMLInputElement).value,
    message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
  };

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  setLoading(false);

  if (res.ok) {
    setSuccess("✅ Thank you! We'll contact you within 24 hours.");
    form.reset();
  } else {
    setSuccess("❌ Something went wrong. Please email us directly.");
  }
};

  return (
    <section id="contact" className="relative py-24 sm:py-32 section-gradient-top">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] rounded-full bg-blue-600/[0.025] blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[700px] h-[500px] rounded-full bg-indigo-600/[0.02] blur-[120px]" />
      </div>
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="relative mx-auto max-w-7xl px-6 space-y-12 sm:space-y-16">
        <div>
          <SectionHeader
            label="Contact"
            title={
              <>
                Ready to Dominate Your Market{" "}
                <span className="text-blue-400">Online?</span>
              </>
            }
            description="Tell us about your business. We'll respond within 24 business hours with honest assessment of whether we're a good fit. No automated responses, no high-pressure sales."
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4 rounded-xl border border-white/[0.12] bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5 transition-all duration-700 hover:border-white/25 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-blue-500/15">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 ring-1 ring-blue-500/30">
                    <Icon className="h-4.5 w-4.5 text-blue-400" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400/80">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-zinc-200">{item.value}</p>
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

            <div className="rounded-xl border border-white/[0.15] bg-linear-to-br from-blue-500/20 to-violet-500/10 p-6 shadow-lg shadow-blue-500/20">
              <p className="text-sm font-semibold text-white">
                What to expect from our conversation
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                We'll discuss your business, current web presence, and goals. If we're a good fit, we'll give you actionable next steps. If not, we'll be honest about it.
              </p>
            </div>
          </div>

          <MagicCard
            className="rounded-2xl lg:col-span-3 border border-white/[0.15]"
            gradientFrom="#3b82f6"
            gradientTo="#8b5cf6"
            gradientColor="#0f172a"
            gradientOpacity={0.45}
          >
            <form
              className="space-y-5 p-6 sm:p-8"
              onSubmit={handleSubmit}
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
                    name="name"
                    placeholder="John Smith"
                    className="..."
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
                    name="email"
                    type="email"
                    placeholder="john@yourbusiness.com"
                    className="..."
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
                  name="business"
                  placeholder="Your Company LLC"
                  className="..."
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
                  name="message"
                  rows={5}
                  placeholder="What does your business do? What are you hoping to achieve with a new website?"
                  className="resize-none border-white/15 bg-white/[0.05] text-white placeholder:text-zinc-500 focus:bg-white/[0.08] focus:border-white/25 transition-all"
                />
              </div>

              <ShimmerButton
                type="submit"
                shimmerColor="#93c5fd"
                background="linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                borderRadius="12px"
                className="w-full py-3 text-sm font-medium"
              >
                {loading ? "Sending..." : "Request Your Assessment"}
              </ShimmerButton>

              <p className="text-center text-xs text-zinc-500">
                We respect your privacy. No spam, ever.
              </p>

              {success && (
                <p className="text-center text-sm text-green-400">
                  {success}
                </p>
              )}

            </form>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
