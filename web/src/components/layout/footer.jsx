import Link from "next/link";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { QUICK_LINKS, SITE, SOCIAL_LINKS } from "@/config/site";
import LiveStats from "@/features/site/components/live-stats";
import BackToTop from "@/components/layout/back-to-top";
import Logo from "@/components/layout/logo";

const LINK = "transition-colors hover:text-brand-yellow";
const LEGAL_LINKS = [
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
];

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-12">
      <div className="mx-auto max-w-[1600px] px-4 md:px-6">
        <div className="relative z-10 -mb-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-yellow p-6 text-brand-navy shadow-lg md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">
              Got something to sell or a skill to offer?
            </h2>
            <p className="mt-1 text-sm">Put it in front of students on your campus.</p>
          </div>
          <Link
            href={ROUTES.newPost}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <Plus className="size-4" /> Post an ad
          </Link>
        </div>
      </div>

      <div className="bg-brand-navy pt-24 pb-6 text-white/70">
        <div className="mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr_auto]">
            <div className="col-span-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center md:col-span-1">
              <Link
                href={ROUTES.home}
                aria-label={`${SITE.name} home`}
                className="shrink-0 rounded-xl bg-white px-3 py-2"
              >
                <Logo className="h-20" />
              </Link>
              <div>
                <p className="max-w-xs text-base leading-snug text-white">{SITE.tagline}</p>
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className={`mt-2 inline-flex items-center gap-2 text-sm break-all ${LINK}`}
                >
                  <Mail className="size-4 shrink-0" /> {SITE.contactEmail}
                </a>
              </div>
            </div>

            <Column title="Explore">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title="Follow us">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 ${LINK}`}
                  >
                    {link.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </Column>

            <div className="col-span-2 md:col-span-1">
              <LiveStats />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-xs md:flex-row md:pr-16">
            <p>
              © {new Date().getFullYear()} {SITE.name}. Developed by{" "}
              <a
                href={SITE.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-brand-yellow"
              >
                {SITE.developer.name}
              </a>
            </p>
            <ul className="flex gap-5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
