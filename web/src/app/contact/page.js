import { Mail, ShieldAlert } from "lucide-react";
import { SITE } from "@/config/site";
import ContactForm from "@/features/site/components/contact-form";
import { InfoHero } from "@/components/shared/info-page";

export const metadata = {
  title: "Contact us — CampusHub",
  description: "Ask a question, report an ad or get help with CampusHub.",
};

export default function ContactPage() {
  return (
    <>
      <InfoHero
        title="Contact us"
        intro="Ask a question, report an ad or get help with your account."
      />
      <div className="mx-auto grid max-w-4xl gap-5 px-4 py-10 md:grid-cols-[1fr_2fr]">
        <div className="grid content-start gap-5">
          <div className="rounded-xl border bg-card p-5">
            <Mail className="mb-2 size-5 text-primary" />
            <h2 className="font-bold">Email</h2>
            <a href={`mailto:${SITE.contactEmail}`} className="text-sm break-all text-primary">
              {SITE.contactEmail}
            </a>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <ShieldAlert className="mb-2 size-5 text-primary" />
            <h2 className="font-bold">Reporting an ad</h2>
            <p className="text-sm text-muted-foreground">
              Include the ad title and what is wrong with it.
            </p>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
