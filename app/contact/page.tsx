import type { Metadata } from "next";
import { CONTACT_EMAIL } from "../data/site";
import InfoPage from "../ui/InfoPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the EnglishDailyLearning team about lessons, corrections, partnerships, privacy, or copyright matters.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contact"
      title="We’d like to hear from you"
      intro="Send us a question, suggest a lesson topic, report a correction, or contact us about privacy and content rights."
    >
      <h2>Email EnglishDailyLearning</h2>
      <p>
        The simplest way to reach the team is by email at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        Please include the lesson URL when your message concerns a specific activity. For a correction, tell us which word, question, or explanation needs attention. For a copyright request, identify the material and explain your relationship to the rights holder.
      </p>

      <h2>What you can contact us about</h2>
      <ul>
        <li>Lesson questions, language corrections, or accessibility issues</li>
        <li>Suggestions for future English topics</li>
        <li>Privacy or personal-data questions</li>
        <li>Copyright, attribution, or video-licensing concerns</li>
        <li>Educational partnerships and general business enquiries</li>
      </ul>

      <h2>Response times</h2>
      <p>
        EnglishDailyLearning is a small educational project. We aim to review messages within five business days, although legal, privacy, and copyright matters may require additional verification.
      </p>
    </InfoPage>
  );
}
