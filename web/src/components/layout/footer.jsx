import { Mail } from "lucide-react";
import { QUICK_LINKS, SITE, SOCIAL_LINKS } from "@/config/site";
import LiveStats from "@/features/site/components/live-stats";
import BackToTop from "@/components/layout/back-to-top";
import Logo from "@/components/layout/logo";

const ACCENT_HOVER = "hover:text-[#00c853]";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0a192f] via-[#1a365d] to-[#2c5282] text-white/75">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <Logo name={`${SITE.name}.com`} />
            <p>{SITE.tagline}</p>
            <p className="flex items-center gap-2 text-sm">
              <Mail className="size-4 text-[#00c853]" /> {SITE.contactEmail}
            </p>
          </div>
          <div className="md:text-center">
            <h2 className="mb-3 font-bold text-white">Quick Links</h2>
            <ul className="flex flex-col gap-2 md:flex-row md:justify-center md:gap-5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={ACCENT_HOVER}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <h2 className="mb-3 font-bold text-white">Follow Us</h2>
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white hover:bg-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm md:flex-row">
          <p>© 2025 {SITE.developer.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-4">
            <a href="#privacy" className={ACCENT_HOVER}>
              Privacy
            </a>
            <a href="#terms" className={ACCENT_HOVER}>
              Terms
            </a>
            <span>
              Developed by{" "}
              <a
                href={SITE.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#00c853]"
              >
                {SITE.developer.name}
              </a>
            </span>
          </p>
        </div>

        <div className="mt-5 flex justify-center">
          <LiveStats />
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
