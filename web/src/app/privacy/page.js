import { SITE } from "@/config/site";
import { InfoBody, InfoHero, Section } from "@/components/shared/info-page";

export const metadata = {
  title: "Privacy Policy — CampusHub",
  description: "What CampusHub collects, why, and what others can see.",
};

export default function PrivacyPage() {
  return (
    <>
      <InfoHero
        title="Privacy Policy"
        intro="What we collect, why we need it, and what other people can see. Last updated December 2026."
      />
      <InfoBody>
        <Section title="What we collect">
          <ul>
            <li>Account details: name, username, email address and phone number.</li>
            <li>Your password, stored only in scrambled (hashed) form.</li>
            <li>If you use Google sign-in: your name and email address from Google.</li>
            <li>Your ads: text, price, contact number and any image you upload.</li>
            <li>
              Visit statistics: page view counts, and a scrambled code made from your IP address and
              browser type, used to count visitors.
            </li>
          </ul>
        </Section>

        <Section title="How we use it">
          <ul>
            <li>To create your account and let you sign in.</li>
            <li>To review, publish and manage ads.</li>
            <li>To email you a one-time code when you reset your password.</li>
            <li>To protect the site from abuse and to show visitor numbers.</li>
          </ul>
        </Section>

        <Section title="What others can see">
          <p>
            An approved ad is public. That includes its text, image, contact number and your name or
            username. Do not put anything in an ad that you do not want strangers to see.
          </p>
          <p>Site admins can see account details in order to manage the site.</p>
        </Section>

        <Section title="Where it is kept and who helps us">
          <p>
            We use outside services to run the site: a hosted database, image storage (Vercel Blob),
            an email service and Google sign-in. We do not sell your personal information.
          </p>
          <p>Your browser stores your sign-in on your device until you log out.</p>
        </Section>

        <Section title="Your choices">
          <p>
            You can edit or delete your own ads at any time. To correct or delete your account,
            email{" "}
            <a href={`mailto:${SITE.contactEmail}`} className="font-semibold text-primary">
              {SITE.contactEmail}
            </a>
            . Deleting an account also removes its ads.
          </p>
        </Section>
      </InfoBody>
    </>
  );
}
