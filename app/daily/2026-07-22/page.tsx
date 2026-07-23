import type { Metadata } from "next";
import { TODAY_LESSON } from "../../data/lessons";
import { SITE_NAME, SITE_URL } from "../../data/site";
import DailyLesson from "../../ui/DailyLesson";
import LessonReference from "../../ui/LessonReference";

export const metadata: Metadata = {
  title: TODAY_LESSON.title,
  description: TODAY_LESSON.description,
  alternates: { canonical: TODAY_LESSON.path },
  openGraph: {
    type: "article",
    title: TODAY_LESSON.title,
    description: TODAY_LESSON.description,
    url: TODAY_LESSON.path,
    publishedTime: TODAY_LESSON.publishedAt,
    authors: [TODAY_LESSON.author],
    images: ["/og.png"],
  },
};

export default function DailyLessonPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: TODAY_LESSON.title,
    description: TODAY_LESSON.description,
    url: `${SITE_URL}${TODAY_LESSON.path}`,
    datePublished: TODAY_LESSON.publishedAt,
    inLanguage: "en",
    educationalLevel: TODAY_LESSON.level,
    timeRequired: "PT10M",
    learningResourceType: ["Video lesson", "Vocabulary practice", "Listening quiz"],
    teaches: TODAY_LESSON.learningObjectives,
    author: {
      "@type": "Organization",
      name: TODAY_LESSON.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    hasPart: {
      "@type": "VideoObject",
      name: TODAY_LESSON.title,
      description: TODAY_LESSON.description,
      embedUrl: `https://www.youtube-nocookie.com/embed/${TODAY_LESSON.youtubeId}`,
      uploadDate: TODAY_LESSON.publishedAt,
      transcript: TODAY_LESSON.transcript
        .map((line) => `[${line.timestamp}] ${line.speaker}: ${line.text}`)
        .join("\n"),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <DailyLesson lesson={TODAY_LESSON}>
        <LessonReference lesson={TODAY_LESSON} />
      </DailyLesson>
    </>
  );
}
