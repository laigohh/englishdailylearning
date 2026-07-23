import type { Lesson } from "../data/lessons";
import type { ReactNode } from "react";

function TranscriptText({ text, terms }: { text: string; terms: string[] }) {
  const escapedTerms = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escapedTerms.join("|")})`, "gi");
  const termSet = new Set(terms.map((term) => term.toLowerCase()));

  return text.split(pattern).map((part, index) =>
    termSet.has(part.toLowerCase()) ? (
      <mark key={`${part}-${index}`} className="rounded bg-amber-100 px-1 font-extrabold text-amber-800">
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

function Accordion({
  title,
  description,
  count,
  children,
}: {
  title: string;
  description: string;
  count?: string;
  children: ReactNode;
}) {
  return (
    <details className="group border-b-2 border-slate-100 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 marker:content-none sm:px-7">
        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-lg font-black text-indigo-500 transition-transform group-open:rotate-45"
        >
          +
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-slate-800">{title}</span>
          <span className="mt-0.5 block text-sm font-semibold text-slate-500">{description}</span>
        </span>
        {count && (
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-500 sm:inline-block">
            {count}
          </span>
        )}
      </summary>
      <div className="border-t-2 border-slate-100 bg-slate-50/60 px-5 py-6 sm:px-7 sm:py-8">
        {children}
      </div>
    </details>
  );
}

export default function LessonReference({ lesson }: { lesson: Lesson }) {
  return (
    <article
      id="lesson-notes"
      className="scroll-mt-24 py-10 sm:py-12"
      aria-labelledby="lesson-notes-heading"
    >
      <div className="mx-auto max-w-5xl px-4">
        <div className="overflow-hidden rounded-3xl border-2 border-indigo-100 bg-white shadow-sm">
          <header className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div className="max-w-3xl">
                <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">
                  Review after the activity
                </p>
                <h2 id="lesson-notes-heading" className="mt-2 text-3xl font-black text-slate-800 sm:text-4xl">
                  Lesson notes &amp; reference
                </h2>
                <p className="mt-4 font-semibold leading-7 text-slate-600">
                  {lesson.articleIntroduction[0]}
                </p>
              </div>
              <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-amber-100 text-3xl">
                📝
              </span>
            </div>

            <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <div className="flex gap-1.5">
                <dt className="font-extrabold text-slate-400">Level</dt>
                <dd className="font-black text-slate-700">{lesson.level}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-extrabold text-slate-400">Time</dt>
                <dd className="font-black text-slate-700">{lesson.duration}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-extrabold text-slate-400">Published</dt>
                <dd className="font-black text-slate-700">{lesson.date}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-extrabold text-slate-400">By</dt>
                <dd className="font-black text-slate-700">{lesson.author}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2" aria-label="Vocabulary in this lesson">
              {lesson.vocabulary.map((item) => (
                <span key={item.word} className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-sm font-extrabold text-indigo-600">
                  {item.word}
                </span>
              ))}
            </div>
          </header>

          <div className="border-t-2 border-slate-100">
            <Accordion
              title="Understanding the topic"
              description="Introduction and learning objectives"
            >
              <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
                <div className="space-y-4 font-semibold leading-8 text-slate-600">
                  {lesson.articleIntroduction.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <aside className="self-start rounded-3xl border-2 border-emerald-100 bg-emerald-50 p-5" aria-labelledby="objectives-heading">
                  <h3 id="objectives-heading" className="text-lg font-black text-slate-800">Learning objectives</h3>
                  <ul className="mt-4 space-y-3">
                    {lesson.learningObjectives.map((objective) => (
                      <li key={objective} className="flex gap-3 font-bold leading-relaxed text-slate-600">
                        <span aria-hidden className="text-emerald-500">✓</span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </Accordion>

            <Accordion
              title="Vocabulary reference"
              description="IPA, part of speech, definitions, and examples"
              count={`${lesson.vocabulary.length} expressions`}
            >
              <div className="grid gap-4">
                {lesson.vocabulary.map((item) => (
                  <section key={item.word} className="rounded-2xl border-2 border-indigo-100 bg-white p-5">
                    <div className="grid gap-4 md:grid-cols-[0.65fr_1.35fr]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-black text-slate-800">{item.word}</h3>
                          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-600">
                            {item.type}
                          </span>
                        </div>
                        <p className="mt-1 font-bold text-slate-400">
                          <span className="sr-only">IPA pronunciation: </span>{item.pronunciation}
                        </p>
                      </div>
                      <div>
                        <p className="font-bold leading-relaxed text-slate-700">{item.definition}</p>
                        <p className="mt-2 border-l-4 border-amber-300 pl-4 font-semibold italic leading-relaxed text-slate-500">
                          “{item.example}”
                        </p>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </Accordion>

            <Accordion
              title="Detailed listening notes"
              description="The language and sequence to notice"
              count={`${lesson.listeningNotes.length} notes`}
            >
              <p className="max-w-3xl font-semibold leading-relaxed text-slate-500">
                These teacher-prepared notes summarize the important language and sequence without reproducing a transcript.
              </p>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                {lesson.listeningNotes.map((note, index) => (
                  <li key={note.title} className="rounded-2xl border-2 border-amber-100 bg-amber-50 p-5">
                    <div className="flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-400 text-sm font-black text-amber-950">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-black text-slate-800">{note.title}</h3>
                        <p className="mt-2 font-semibold leading-relaxed text-slate-600">{note.text}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Accordion>

            <Accordion
              title="Full transcript"
              description="Read the complete speaker-by-speaker conversation"
              count={`${lesson.transcript.length} lines`}
            >
              <div className="flex gap-3 rounded-2xl border-2 border-amber-100 bg-amber-50 p-4">
                <span aria-hidden className="text-xl">💡</span>
                <p className="font-semibold leading-relaxed text-slate-600">
                  Try the listening activity before opening the transcript. Target expressions are highlighted to make review easier.
                </p>
              </div>
              <ol className="mt-5 grid gap-3">
                {lesson.transcript.map((line, index) => (
                  <li key={`${line.timestamp}-${line.speaker}-${index}`} className="grid gap-2 rounded-2xl border-2 border-slate-200 bg-white p-4 sm:grid-cols-[4rem_6rem_1fr] sm:gap-4">
                    <time className="text-xs font-extrabold text-slate-400" dateTime={`PT${line.timestamp.replace(":", "M")}S`}>
                      {line.timestamp}
                    </time>
                    <span className="font-black text-indigo-600">{line.speaker}</span>
                    <p className="font-semibold leading-relaxed text-slate-700">
                      <TranscriptText text={line.text} terms={lesson.vocabulary.map((item) => item.word)} />
                    </p>
                  </li>
                ))}
              </ol>
            </Accordion>

            <Accordion
              title="Questions & answer explanations"
              description="Review the listening test after completing it"
              count={`${lesson.listeningQuestions.length} questions`}
            >
              <p className="font-semibold text-slate-500">
                Complete the interactive test first if you do not want to see the answers yet.
              </p>
              <div className="mt-5 grid gap-4">
                {lesson.listeningQuestions.map((question, index) => (
                  <section key={question.question} className="rounded-2xl border-2 border-slate-200 bg-white p-5">
                    <h3 className="font-black text-slate-800">
                      <span className="mr-2 text-indigo-500">{index + 1}.</span>{question.question}
                    </h3>
                    <ol className="mt-3 space-y-1 pl-6 font-semibold text-slate-500" type="A">
                      {question.options.map((option) => <li key={option} className="pl-1">{option}</li>)}
                    </ol>
                    <div className="mt-4 rounded-2xl border-2 border-emerald-100 bg-emerald-50 p-4">
                      <p className="font-black text-emerald-700">
                        Answer: {String.fromCharCode(65 + question.answer)} — {question.options[question.answer]}
                      </p>
                      <p className="mt-2 font-semibold leading-relaxed text-slate-600">{question.explanation}</p>
                    </div>
                  </section>
                ))}
              </div>
            </Accordion>
          </div>
        </div>
      </div>
    </article>
  );
}
