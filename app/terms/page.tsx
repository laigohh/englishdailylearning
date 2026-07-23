import type { Metadata } from "next";
import { CONTACT_EMAIL } from "../data/site";
import InfoPage from "../ui/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when using EnglishDailyLearning lessons, activities, videos, and educational content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Legal · Last updated July 22, 2026"
      title="Terms of Use"
      intro="These terms describe the permitted use of EnglishDailyLearning and the responsibilities that come with using the website."
    >
      <h2>1. Using EnglishDailyLearning</h2>
      <p>
        EnglishDailyLearning provides educational articles, vocabulary references, quizzes, and listening activities for personal learning. You may access and use the public lessons for lawful, non-commercial study. You are responsible for your internet connection, browser, and any costs associated with accessing third-party video services.
      </p>

      <h2>2. Educational information</h2>
      <p>
        We work to make lessons clear and accurate, but language usage varies by region and context. EnglishDailyLearning does not guarantee that every explanation is error-free or suitable for a particular examination, qualification, or professional purpose. Quiz scores are learning feedback and are not formal certifications.
      </p>

      <h2>3. Intellectual property</h2>
      <p>
        Original EnglishDailyLearning text, lesson structure, vocabulary explanations, questions, and visual design are protected by applicable intellectual-property laws. You may quote short portions for personal study or commentary with attribution, but you may not republish complete lessons, copy the site at scale, sell the material, or remove ownership notices without written permission.
      </p>
      <p>
        Embedded videos, trademarks, and other third-party materials remain the property of their respective owners and are governed by the relevant platform or rights holder’s terms. An embed does not imply that EnglishDailyLearning owns the video.
      </p>

      <h2>4. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>interfere with the website’s security or normal operation;</li>
        <li>use automated systems in a way that places an unreasonable load on the service;</li>
        <li>attempt to access private systems or data without authorization;</li>
        <li>use the site to violate another person’s rights or applicable law; or</li>
        <li>misrepresent EnglishDailyLearning content as your own.</li>
      </ul>

      <h2>5. Third-party services and availability</h2>
      <p>
        The website may link to or embed services operated by others, including YouTube. We do not control their availability, privacy practices, or content. EnglishDailyLearning may change, correct, suspend, or remove lessons and features when necessary, and uninterrupted access is not guaranteed.
      </p>

      <h2>6. Limitation of responsibility</h2>
      <p>
        To the extent permitted by law, EnglishDailyLearning is provided on an “as available” basis. We are not responsible for indirect loss arising from use of the website, reliance on educational content, or the operation of third-party services. Nothing in these terms excludes rights or responsibilities that cannot legally be excluded.
      </p>

      <h2>7. Contact</h2>
      <p>
        Questions about these terms, permission to reuse material, or concerns about content can be sent to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </InfoPage>
  );
}
