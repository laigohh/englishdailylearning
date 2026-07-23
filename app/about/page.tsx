import type { Metadata } from "next";
import InfoPage from "../ui/InfoPage";

export const metadata: Metadata = {
  title: "About",
  description: "Learn how EnglishDailyLearning turns short videos into practical daily English listening and vocabulary lessons.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="About EnglishDailyLearning"
      title="A small lesson that fits into a real day"
      intro="EnglishDailyLearning helps independent learners turn a short video into vocabulary they can remember and spoken English they can understand."
    >
      <h2>Why we built EnglishDailyLearning</h2>
      <p>
        Watching English videos is enjoyable, but passive watching does not always lead to active learning. New expressions can disappear as soon as the video ends. EnglishDailyLearning adds a clear learning path to each daily topic so that learners know what to notice, what to practise, and how to check their understanding.
      </p>
      <p>
        The goal is consistency rather than intensity. Each lesson is designed to take about ten minutes and focuses on a small set of practical expressions. Learners listen once for meaning, study the vocabulary, retrieve it through short activities, and then listen again with stronger understanding.
      </p>

      <h2>Our teaching approach</h2>
      <ul>
        <li><strong>Context first:</strong> the lesson begins with listening, so vocabulary has a situation and purpose.</li>
        <li><strong>Clear explanations:</strong> each word includes its part of speech, IPA pronunciation, definition, and an example.</li>
        <li><strong>Active recall:</strong> matching and dictation ask learners to produce an answer rather than simply reread it.</li>
        <li><strong>Listen again:</strong> the final questions help learners notice how much more they understand after practice.</li>
      </ul>

      <h2>Who writes the lessons?</h2>
      <p>
        Lessons are prepared by the EnglishDailyLearning editorial team for adult and teenage independent learners. Each page includes its publication date, level, objectives, listening notes, vocabulary reference, and answer explanations so learners can understand what they are studying and revisit it later.
      </p>

      <h2>Our content promise</h2>
      <p>
        We aim to publish original educational material that adds meaningful instruction to every video topic. We do not present embedded videos as our own unless we own them, and we use detailed listening notes instead of reproducing third-party transcripts without permission.
      </p>
    </InfoPage>
  );
}
