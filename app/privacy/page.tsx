import type { Metadata } from "next";
import { CONTACT_EMAIL } from "../data/site";
import InfoPage from "../ui/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How EnglishDailyLearning handles lesson progress, technical data, video embeds, cookies, and advertising services.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Legal · Last updated July 22, 2026"
      title="Privacy Policy"
      intro="This policy explains what information EnglishDailyLearning may process, why it is used, and the choices available to visitors."
    >
      <h2>1. Information used by the website</h2>
      <p>
        You can use the public EnglishDailyLearning lessons without creating an account. The interactive lesson stores your current step and completion status in your browser’s local storage. This information remains on your device and is used only to restore your lesson progress.
      </p>
      <p>
        Like most websites, our hosting provider may process standard technical logs, such as an IP address, browser type, device information, requested URL, and request time. These records are used to deliver the site, maintain security, diagnose errors, and understand aggregate service performance.
      </p>

      <h2>2. Embedded YouTube videos</h2>
      <p>
        Lesson pages may include videos embedded from YouTube using its privacy-enhanced domain. When you load or play an embedded video, Google or YouTube may receive technical information and may use cookies or similar technologies according to their own policies. Your interaction with the player is governed by the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.
      </p>

      <h2>3. Advertising and Google AdSense</h2>
      <p>
        EnglishDailyLearning may use Google AdSense or similar advertising services in the future. If advertising is enabled, Google and its partners may collect, share, and use data to serve, measure, and personalize ads. Technologies involved may include cookies, web beacons, IP addresses, and other device or browser identifiers. Third parties may place and read cookies in your browser or use web beacons and IP addresses as a result of ad serving.
      </p>
      <p>
        You can learn more about{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how Google uses information from sites or apps that use its services
        </a>. Where required by law, EnglishDailyLearning will request consent before using non-essential advertising or measurement technologies. Consent choices will be made available when advertising is activated.
      </p>

      <h2>4. Cookies and browser choices</h2>
      <p>
        You can remove saved lesson progress by clearing this site’s local storage in your browser. You can also control or delete cookies using your browser settings. Blocking some third-party technologies may affect the YouTube player or future advertising features but will not prevent you from reading the lesson notes.
      </p>

      <h2>5. Sharing and retention</h2>
      <p>
        We do not sell information that directly identifies you. Technical data may be processed by service providers that help us host, secure, measure, or monetize the website. Providers retain data according to their own terms and our service configuration. Local lesson progress remains on your device until you delete it.
      </p>

      <h2>6. Children’s privacy</h2>
      <p>
        EnglishDailyLearning is a general-audience learning resource and is not directed to children under 13. We do not knowingly request personal information from children. If you believe a child has provided personal information to us, contact us so we can investigate.
      </p>

      <h2>7. Your questions and rights</h2>
      <p>
        Depending on where you live, you may have rights concerning access, deletion, correction, objection, or restriction of personal-data processing. To ask a privacy question or make a request, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may need enough information to verify and respond to the request.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>
        We may update this policy when the website, service providers, advertising setup, or applicable requirements change. The latest revision date will always appear at the top of this page.
      </p>
    </InfoPage>
  );
}
