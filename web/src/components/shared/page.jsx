/** Page width, spacing and headings, so every screen lines up the same way. */
import { Check } from "lucide-react";
import Logo from "@/components/layout/logo";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PageContainer({ className, children }) {
  return <div className={cn("mx-auto max-w-6xl px-4 py-10", className)}>{children}</div>;
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {description && <p className="text-sm break-words text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const PERKS = [
  "Post ads for your skills and services",
  "Every ad is reviewed before it goes live",
  "Contact advertisers directly",
];

/** Card with a brand panel, used by login, registration and password reset. */
export function CenteredCard({ title, description, children }) {
  return (
    <div className="flex justify-center px-4 py-10 md:py-14">
      <Card className="w-full max-w-4xl gap-0 overflow-hidden py-0 shadow-xl md:grid md:grid-cols-[2fr_3fr]">
        <aside className="hidden flex-col justify-between gap-10 bg-brand-navy p-8 text-white md:flex">
          <span className="self-start rounded-xl bg-white px-4 py-3">
            <Logo className="h-24" />
          </span>
          <div>
            <p className="text-2xl leading-snug font-bold">Your campus marketplace.</p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {PERKS.map((perk) => (
                <li key={perk} className="flex gap-2">
                  <Check className="size-4 shrink-0 text-brand-yellow" /> {perk}
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="p-6 md:p-10">
          <h1 className="text-2xl font-bold">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </Card>
    </div>
  );
}
