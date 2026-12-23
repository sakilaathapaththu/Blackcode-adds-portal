import { SITE } from "@/config/site";
import { InfoBody, InfoHero, Section } from "@/components/shared/info-page";

export const metadata = {
  title: "Terms of Use — CampusHub",
  description: "The rules for using CampusHub and posting ads.",
};

export default function TermsPage() {
  return (
    <>
      <InfoHero
        title="Terms of Use"
        intro="By using CampusHub or posting an ad, you agree to these rules. Last updated December 2026."
      />
      <InfoBody>
        <Section title="Your account">
          <p>
            Give correct details, keep your password private and use your own account. You are
            responsible for what is posted from it.
          </p>
        </Section>

        <Section title="Ad review">
          <p>
            Every ad is checked by an admin and is published only after approval. We may reject,
            cancel or remove any ad. Changing an approved ad sends it for review again.
          </p>
        </Section>

        <Section title="Not allowed">
          <ul>
            <li>Sexual, adult or nude content, or any sexual services.</li>
            <li>Anything that involves or targets children in a harmful way.</li>
            <li>Illegal goods or services, drugs or weapons.</li>
            <li>Scams, false claims, fake documents or certificates.</li>
            <li>Hate, threats, harassment or violent content.</li>
            <li>Other people’s personal details, images or work used without permission.</li>
            <li>Taking exams for someone else, or other impersonation.</li>
          </ul>
          <p>Accounts that break these rules may be removed.</p>
        </Section>

        <Section title="Study related services">
          <p>
            Tutoring, guidance and project support are welcome. You are responsible for following
            the academic rules of your university or institute, including the rules about submitting
            work as your own.
          </p>
        </Section>

        <Section title="Dealing with each other">
          <p>
            CampusHub only shows ads. We are not a party to any agreement or payment between you and
            an advertiser, and we do not guarantee their work. Check who you are dealing with before
            you pay.
          </p>
        </Section>

        <Section title="Ownership">
          <p>
            CampusHub is developed and owned by{" "}
            <a
              href={SITE.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary"
            >
              {SITE.developer.name} (blackcodedev.com)
            </a>
            . All rights in the site, its design and its code are reserved. Ads and images remain
            the responsibility of the people who post them.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Report an ad or ask a question at{" "}
            <a href={`mailto:${SITE.contactEmail}`} className="font-semibold text-primary">
              {SITE.contactEmail}
            </a>
            . We may update these terms, and the date above will change when we do.
          </p>
        </Section>
      </InfoBody>
    </>
  );
}
