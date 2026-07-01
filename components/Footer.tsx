import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  services: [
    { label: "Business Websites", href: "#services" },
    { label: "Landing Pages", href: "#services" },
    { label: "AI Automation", href: "#services" },
    { label: "SEO & Performance", href: "#services" },
  ],
  company: [
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.12] bg-background">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full bg-blue-600/[0.02] blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] rounded-full bg-violet-600/[0.015] blur-[100px]" />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5 group transition-all duration-300 hover:opacity-90" aria-label="Scalio Studio - Home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-500">
                S
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Scalio Studio
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Premium web design and AI automation for US business owners who
              refuse to settle for a template. Built to convert. Designed to
              impress.
            </p>
            <a
              href="mailto:scaliostudio.ai@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white group"
            >
              <Mail className="h-4 w-4" />
              scaliostudio.ai@gmail.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Services
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Company
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Get started
              </h3>
              <p className="mt-4 text-sm text-zinc-400">
                Ready to stand out online?
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Book a free call
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.1] pt-8 sm:flex-row">
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} Scalio Studio. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-zinc-600">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
