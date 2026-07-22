import type { Metadata } from "next";
import DailyLesson from "../../ui/DailyLesson";

export const metadata: Metadata = {
  title: "Meet New People with Confidence | EnglishDaily",
  description:
    "Watch today’s English video, learn five useful expressions, practise them, and finish with a listening test.",
};

export default function DailyLessonPage() {
  return <DailyLesson />;
}
