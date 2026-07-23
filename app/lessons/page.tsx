import type { Metadata } from "next";
import Link from "next/link";
import { LESSONS } from "../data/lessons";
import InfoPage from "../ui/InfoPage";

export const metadata: Metadata = {
  title: "Daily English Lessons",
  description: "Browse EnglishDailyLearning video lessons with vocabulary practice, listening questions, and complete study notes.",
  alternates: { canonical: "/lessons" },
};

export default function LessonsPage() {
  return (
    <InfoPage
      eyebrow="Lesson library"
      title="Daily English lessons"
      intro="Every lesson has its own permanent URL, interactive practice, and a complete reference you can revisit whenever you need it."
    >
      <div className="not-prose grid gap-5">
        {LESSONS.map((lesson) => (
          <article key={lesson.id} className="rounded-3xl border-2 border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">{lesson.date}</span>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-600">{lesson.level}</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-600">{lesson.duration}</span>
            </div>
            <h2 className="mt-4 text-2xl font-black text-slate-800">{lesson.title}</h2>
            <p className="mt-3 font-semibold leading-relaxed text-slate-500">{lesson.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {lesson.vocabulary.map((item) => (
                <span key={item.word} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-bold text-slate-500">
                  {item.word}
                </span>
              ))}
            </div>
            <Link href={lesson.path} className="btn-press mt-6 inline-block border-indigo-700 bg-indigo-500 px-6 py-3 text-white hover:bg-indigo-400">
              Open this lesson →
            </Link>
          </article>
        ))}
      </div>
    </InfoPage>
  );
}
