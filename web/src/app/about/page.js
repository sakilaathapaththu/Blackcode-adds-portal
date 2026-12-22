import Link from "next/link";
import { Megaphone, Search, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { InfoBody, InfoHero, Section } from "@/components/shared/info-page";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About — CampusHub",
  description: "CampusHub is an ad marketplace for students, graduates and anyone who needs help.",
};

const STEPS = [
  [Megaphone, "Post your ad", "Create an account and describe the service or item you offer."],
  [ShieldCheck, "We review it", "An admin checks every ad. Only approved ads are published."],
  [Search, "Get contacted", "People find your ad and call or message you directly."],
];

export default function AboutPage() {
  return (
    <>
      <InfoHero
        title="About CampusHub"
        intro="A marketplace where students, graduates and anyone else can find help for a project or task, and offer their own skills."
      />
      <InfoBody>
        <Section id="who" title="Who it is for">
          <p>
            CampusHub is for university and campus students, graduates and the general public. If
            you need a project or something else built or done, you can find a person who offers it
            and contact them. If you have a skill or something to offer, you can publish your own
            ad.
          </p>
          <p>
            It works like a classified ads site: we show the ads, and you deal with the advertiser
            directly.
          </p>
        </Section>

        <div id="how" className="grid gap-4 md:grid-cols-3">
          {STEPS.map(([Icon, title, text]) => (
            <div key={title} className="rounded-xl border bg-card p-5">
              <span className="mb-3 inline-flex rounded-lg bg-brand-yellow p-2 text-brand-navy">
                <Icon className="size-5" />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <Section id="services" title="What you can find">
          <p>
            Web development, design, marketing, AI and data work, consulting, content writing,
            education and tuition, and more. Use the category filter on the home page to narrow down
            the ads.
          </p>
        </Section>

        <Section id="safety" title="A safe place">
          <p>
            Every ad is reviewed before it goes public. Sexual or adult content, illegal offers,
            scams and abusive content are not allowed. If you change the content of an approved ad,
            it is reviewed again.
          </p>
        </Section>

        <Section id="contact" title="Support">
          <p>
            Questions, or want to report an ad? Use our{" "}
            <Link href={ROUTES.contact} className="font-semibold text-primary">
              contact page
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${SITE.contactEmail}`} className="font-semibold text-primary">
              {SITE.contactEmail}
            </a>
            .
          </p>
        </Section>

        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={ROUTES.home}>Browse ads</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={ROUTES.newPost}>Post an ad</Link>
          </Button>
        </div>
      </InfoBody>
    </>
  );
}
