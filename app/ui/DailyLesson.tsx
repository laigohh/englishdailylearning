"use client";

import Link from "next/link";
import { createContext, FormEvent, type ReactNode, useContext, useEffect, useMemo, useState } from "react";
import type { Lesson } from "../data/lessons";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

const LessonContext = createContext<Lesson | null>(null);

function useLesson() {
  const lesson = useContext(LessonContext);
  if (!lesson) throw new Error("DailyLesson components must be rendered inside LessonContext.");
  return lesson;
}

const STEPS = [
  { short: "Listen", title: "First listen", emoji: "▶️" },
  { short: "Learn", title: "Learn the words", emoji: "📚" },
  { short: "Practise", title: "Practise", emoji: "✏️" },
  { short: "Test", title: "Listening test", emoji: "🎧" },
];

function speak(text: string, rate = 0.78) {
  if (!("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
  return true;
}

function scrollToLesson() {
  window.requestAnimationFrame(() => {
    document.getElementById("lesson-panel")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}

function Video({ test = false }: { test?: boolean }) {
  const lesson = useLesson();
  return (
    <>
      <div className="card-pop overflow-hidden border-indigo-100 bg-slate-950 p-2 sm:p-3">
        <div className="aspect-video overflow-hidden rounded-[1.15rem]">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0`}
            title={test ? `${lesson.title} listening test` : lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
      <div className={`mt-4 flex gap-3 rounded-2xl border-2 p-4 ${test ? "border-amber-100 bg-amber-50" : "border-indigo-100 bg-indigo-50"}`}>
        <span className="text-xl" aria-hidden>{test ? "🎯" : "💡"}</span>
        <p className="text-sm font-bold leading-relaxed text-slate-600">
          {test
            ? "Try to listen without subtitles this time. You can replay the video before submitting your answers."
            : "Listen once for the main idea. Don’t worry about understanding every word yet."}
        </p>
      </div>
    </>
  );
}

function StepProgress({
  stage,
  maxStage,
  lessonComplete,
  onSelect,
}: {
  stage: number;
  maxStage: number;
  lessonComplete: boolean;
  onSelect: (step: number) => void;
}) {
  return (
    <section id="lesson-progress" className="mx-auto max-w-5xl scroll-mt-24 px-4" aria-label="Lesson progress">
      <div className="card-pop border-slate-200 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-slate-500">Today’s lesson</p>
            <p className="font-black text-slate-800">{lessonComplete ? "Complete — brilliant work!" : `Step ${stage + 1} of ${STEPS.length}`}</p>
          </div>
          <span className="text-2xl" aria-hidden>{lessonComplete ? "🏆" : "🌱"}</span>
        </div>

        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((step, index) => {
            const unlocked = index <= maxStage;
            const done = index < maxStage || (lessonComplete && index === 3);
            const current = index === stage;
            return (
              <li key={step.short}>
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelect(index)}
                  className={`w-full rounded-2xl border-2 px-2 py-3 text-center transition-colors ${current ? "border-indigo-300 bg-indigo-50 text-indigo-700" : done ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-100 bg-slate-50 text-slate-400"}`}
                  aria-current={current ? "step" : undefined}
                >
                  <span className="block text-lg" aria-hidden>{done ? "✓" : step.emoji}</span>
                  <span className="mt-1 block text-[11px] font-extrabold sm:text-sm">{step.short}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function LearnWords({ onComplete }: { onComplete: () => void }) {
  const lesson = useLesson();
  const [index, setIndex] = useState(0);
  const word = lesson.vocabulary[index];
  const isLast = index === lesson.vocabulary.length - 1;

  function next() {
    if (isLast) {
      onComplete();
      return;
    }
    setIndex((value) => value + 1);
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="text-sm font-extrabold text-slate-500">Word {index + 1} of {lesson.vocabulary.length}</span>
        <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-100" aria-hidden>
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${((index + 1) / lesson.vocabulary.length) * 100}%` }} />
        </div>
      </div>

      <article key={word.word} className="pop-in rounded-3xl border-2 border-indigo-100 bg-indigo-50 p-6 sm:p-9">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-3xl font-black text-slate-800 sm:text-4xl">{word.word}</h3>
              <span className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-extrabold text-indigo-600">{word.type}</span>
            </div>
            <p className="mt-2 text-base font-bold text-slate-400">{word.pronunciation}</p>
          </div>
          <button
            type="button"
            onClick={() => speak(word.word, 0.7)}
            className="btn-press border-indigo-700 bg-indigo-500 px-5 py-3 text-white hover:bg-indigo-400"
            aria-label={`Listen to ${word.word}`}
          >
            🔊 Listen
          </button>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-white bg-white p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">Definition</p>
            <p className="mt-2 font-bold leading-relaxed text-slate-700">{word.definition}</p>
          </div>
          <div className="rounded-2xl border-2 border-white bg-white p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-500">In the video</p>
            <p className="mt-2 font-bold italic leading-relaxed text-slate-600">“{word.example}”</p>
          </div>
        </div>
      </article>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((value) => value - 1)}
          className="btn-press border-slate-300 bg-white px-5 py-3 text-slate-600 hover:bg-slate-50"
        >
          ← Previous
        </button>
        <button
          type="button"
          onClick={next}
          className="btn-press border-indigo-700 bg-indigo-500 px-5 py-3 text-white hover:bg-indigo-400"
        >
          {isLast ? "Practise these words" : "Next word"} →
        </button>
      </div>
    </div>
  );
}

function MatchingPractice({ onComplete }: { onComplete: (score: number) => void }) {
  const lesson = useLesson();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const question = lesson.vocabulary[index];
  const options = useMemo(() => {
    const others = lesson.vocabulary.filter((_, wordIndex) => wordIndex !== index);
    return [question, others[(index + 1) % others.length], others[(index + 2) % others.length]]
      .map((item) => item.definition)
      .sort((a, b) => a.localeCompare(b));
  }, [index, lesson.vocabulary, question]);
  const correctIndex = options.indexOf(question.definition);

  function choose(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === correctIndex) setScore((value) => value + 1);
  }

  function next() {
    const finalScore = score + (selected === correctIndex ? 0 : 0);
    if (index === lesson.vocabulary.length - 1) {
      onComplete(finalScore);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-700">Activity 1 · Match</span>
        <span className="text-sm font-extrabold text-slate-400">{index + 1}/{lesson.vocabulary.length}</span>
      </div>
      <h3 className="text-xl font-black text-slate-800">What does <span className="text-indigo-600">“{question.word}”</span> mean?</h3>
      <div className="mt-5 grid gap-3">
        {options.map((option, optionIndex) => {
          const correct = selected !== null && optionIndex === correctIndex;
          const wrong = selected === optionIndex && optionIndex !== correctIndex;
          return (
            <button
              type="button"
              key={option}
              onClick={() => choose(optionIndex)}
              disabled={selected !== null}
              className={`rounded-2xl border-2 p-4 text-left font-bold transition-colors ${correct ? "border-emerald-400 bg-emerald-50 text-emerald-700" : wrong ? "border-rose-300 bg-rose-50 text-rose-700" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50"}`}
            >
              <span className="mr-3 inline-grid h-7 w-7 place-items-center rounded-lg bg-white text-sm shadow-sm">{String.fromCharCode(65 + optionIndex)}</span>
              {option}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="pop-in mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-indigo-100 bg-indigo-50 p-4 sm:flex-row sm:items-center">
          <p className="font-extrabold text-slate-700">{selected === correctIndex ? "That’s right! 🎉" : "Good try — the correct definition is highlighted."}</p>
          <button type="button" onClick={next} className="btn-press shrink-0 border-indigo-700 bg-indigo-500 px-5 py-2.5 text-white hover:bg-indigo-400">
            {index === lesson.vocabulary.length - 1 ? "Start dictation" : "Next word"} →
          </button>
        </div>
      )}
    </div>
  );
}

function DictationPractice({ matchScore, onComplete }: { matchScore: number; onComplete: () => void }) {
  const lesson = useLesson();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const word = lesson.vocabulary[index];

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = answer.trim().toLowerCase().replace(/[’']/g, "'");
    const expected = word.word.toLowerCase().replace(/[’']/g, "'");
    const correct = normalized === expected;
    setResult(correct ? "correct" : "wrong");
    if (correct) setScore((value) => value + 1);
  }

  function next() {
    if (index === lesson.vocabulary.length - 1) {
      onComplete();
      return;
    }
    setIndex((value) => value + 1);
    setAnswer("");
    setResult(null);
  }

  return (
    <div className="pop-in">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">Activity 2 · Dictation</span>
        <span className="text-sm font-extrabold text-slate-400">{index + 1}/{lesson.vocabulary.length}</span>
      </div>
      <h3 className="text-xl font-black text-slate-800">Listen and type the word or phrase.</h3>
      <p className="mt-2 font-semibold text-slate-500">You can replay it as many times as you need.</p>

      <div className="mt-5 rounded-3xl border-2 border-amber-100 bg-amber-50 p-6 text-center">
        <button type="button" onClick={() => speak(word.word, 0.68)} className="btn-press border-amber-600 bg-amber-400 px-7 py-4 text-lg text-amber-950 hover:bg-amber-300">🔊 Play word</button>
        <p className="mt-3 text-sm font-bold text-amber-700">Hint: {word.type} · {word.word.length} characters</p>
      </div>

      <form onSubmit={check} className="mt-5">
        <label htmlFor="dictation-answer" className="sr-only">Type the word you hear</label>
        <input
          id="dictation-answer"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            if (result === "wrong") setResult(null);
          }}
          disabled={result === "correct"}
          autoComplete="off"
          spellCheck={false}
          placeholder="Type what you hear…"
          className={`w-full rounded-2xl border-2 bg-white px-5 py-4 text-lg font-bold text-slate-700 outline-none transition-colors placeholder:text-slate-300 ${result === "correct" ? "border-emerald-400" : result === "wrong" ? "border-rose-400" : "border-slate-200 focus:border-indigo-400"}`}
        />
        {result === "wrong" && <p className="mt-3 font-bold text-rose-600" role="alert">Not quite. Listen again and check your spelling.</p>}
        {result === "correct" && <p className="mt-3 font-bold text-emerald-600">Correct — “{word.word}” ✨</p>}

        {result === "correct" ? (
          <button type="button" onClick={next} className="btn-press mt-5 w-full border-indigo-700 bg-indigo-500 px-5 py-3 text-white hover:bg-indigo-400 sm:w-auto">
            {index === lesson.vocabulary.length - 1 ? "Go to listening test" : "Next word"} →
          </button>
        ) : (
          <button type="submit" disabled={!answer.trim()} className="btn-press mt-5 w-full border-indigo-700 bg-indigo-500 px-5 py-3 text-white hover:bg-indigo-400 sm:w-auto">Check spelling</button>
        )}
      </form>

      <p className="mt-6 text-sm font-bold text-slate-400">Match score: {matchScore}/{lesson.vocabulary.length} · Dictation score: {score}/{lesson.vocabulary.length}</p>
    </div>
  );
}

function PracticeWords({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"match" | "dictation">("match");
  const [matchScore, setMatchScore] = useState(0);

  if (phase === "match") {
    return (
      <MatchingPractice
        onComplete={(score) => {
          setMatchScore(score);
          setPhase("dictation");
        }}
      />
    );
  }

  return <DictationPractice matchScore={matchScore} onComplete={onComplete} />;
}

function ListeningTest({ onComplete }: { onComplete: () => void }) {
  const lesson = useLesson();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = lesson.listeningQuestions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0,
  );

  function submit() {
    setSubmitted(true);
    onComplete();
  }

  return (
    <div>
      <Video test />

      <div className="mt-8 border-t-2 border-slate-100 pt-8">
        <h3 className="text-2xl font-black text-slate-800">Check your understanding</h3>
        <p className="mt-2 font-semibold text-slate-500">Choose the best answer for each question.</p>
      </div>

      <div className="mt-7 grid gap-7">
        {lesson.listeningQuestions.map((question, questionIndex) => (
          <fieldset key={question.question}>
            <legend className="font-black text-slate-800"><span className="mr-2 text-indigo-500">{questionIndex + 1}.</span>{question.question}</legend>
            <div className="mt-3 grid gap-2.5">
              {question.options.map((option, optionIndex) => {
                const checked = answers[questionIndex] === optionIndex;
                const correct = submitted && optionIndex === question.answer;
                const wrong = submitted && checked && optionIndex !== question.answer;
                return (
                  <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 font-bold transition-colors ${correct ? "border-emerald-300 bg-emerald-50 text-emerald-700" : wrong ? "border-rose-300 bg-rose-50 text-rose-700" : checked ? "border-indigo-400 bg-indigo-50 text-indigo-700" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"}`}>
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={checked}
                      disabled={submitted}
                      onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                      className="h-4 w-4 accent-indigo-500"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          disabled={Object.keys(answers).length !== lesson.listeningQuestions.length}
          className="btn-press mt-7 w-full border-indigo-700 bg-indigo-500 px-6 py-3.5 text-white hover:bg-indigo-400 sm:w-auto"
        >
          Check my answers
        </button>
      ) : (
        <div className="pop-in mt-8 rounded-3xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center sm:p-8">
          <div className="text-5xl" aria-hidden>{score === 3 ? "🏆" : "👏"}</div>
          <h3 className="mt-3 text-2xl font-black text-slate-800">Today’s lesson is complete!</h3>
          <p className="mt-2 font-bold text-slate-500">You scored {score} out of {lesson.listeningQuestions.length} on the listening test.</p>
          <p className="mx-auto mt-3 max-w-md font-semibold text-slate-500">Come back tomorrow for a new video, new vocabulary, and another chance to grow your English.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-press mt-6 border-emerald-700 bg-emerald-500 px-6 py-3 text-white hover:bg-emerald-400">Back to today’s topic ↑</button>
        </div>
      )}
    </div>
  );
}

export default function DailyLesson({ lesson, children }: { lesson: Lesson; children?: ReactNode }) {
  const [pageView, setPageView] = useState<"practice" | "notes">("practice");
  const [stage, setStage] = useState(0);
  const [maxStage, setMaxStage] = useState(0);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);

  // Browser storage is an external data source, so saved progress is restored
  // once after the client mounts.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(`lesson-flow:${lesson.id}:v2`) || "{}");
      const savedMax = Math.min(Math.max(Number(saved.maxStage) || 0, 0), 3);
      const savedStage = Math.min(Math.max(Number(saved.stage) || 0, 0), savedMax);
      setMaxStage(savedMax);
      setStage(savedStage);
      setLessonComplete(Boolean(saved.lessonComplete));
    } catch {
      // Progress stays session-only if browser storage is unavailable.
    } finally {
      setProgressLoaded(true);
    }
  }, [lesson.id]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!progressLoaded) return;
    try {
      localStorage.setItem(
        `lesson-flow:${lesson.id}:v2`,
        JSON.stringify({ stage, maxStage, lessonComplete }),
      );
    } catch {
      // Progress stays session-only if browser storage is unavailable.
    }
  }, [stage, maxStage, lessonComplete, progressLoaded, lesson.id]);

  function goToStage(nextStage: number) {
    if (nextStage > maxStage) return;
    setStage(nextStage);
    scrollToLesson();
  }

  function advance(nextStage: number) {
    setMaxStage((current) => Math.max(current, nextStage));
    setStage(nextStage);
    scrollToLesson();
  }

  function switchPageView(nextView: "practice" | "notes") {
    setPageView(nextView);
    window.requestAnimationFrame(() => {
      document.getElementById("lesson-view-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const stageCopy = [
    {
      eyebrow: "Step 1 · First listen",
      title: "Listen for the main idea",
      description: "Start with the video before studying any words. Just focus on the topic and the speakers’ message.",
    },
    {
      eyebrow: "Step 2 · Learn",
      title: "Meet today’s vocabulary",
      description: "Take each word one at a time. Listen to its pronunciation, read the IPA, and see how it appears in context.",
    },
    {
      eyebrow: "Step 3 · Practise",
      title: "Make the words stick",
      description: "First match each word to its meaning. Then listen and type what you hear.",
    },
    {
      eyebrow: "Step 4 · Test",
      title: "Listen again and test yourself",
      description: "Return to the video and answer three questions. Notice how much more you understand now.",
    },
  ];

  return (
    <LessonContext.Provider value={lesson}>
    <div id="top" className="min-h-screen">
      <SiteHeader />

      <main>
        <nav className="mx-auto flex max-w-5xl items-center gap-2 px-4 pt-6 text-sm font-bold text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/lessons" className="hover:text-indigo-600">Lessons</Link>
          <span aria-hidden>/</span>
          <span className="truncate text-slate-600" aria-current="page">{lesson.title}</span>
        </nav>

        <div id="lesson-view-tabs" className="mx-auto max-w-5xl scroll-mt-24 px-4 pt-5">
          <div className="mx-auto grid max-w-md grid-cols-2 rounded-2xl border-2 border-slate-200 bg-white p-1.5" role="tablist" aria-label="Lesson view">
            <button
              id="practice-tab"
              type="button"
              role="tab"
              aria-selected={pageView === "practice"}
              aria-controls="practice-panel"
              onClick={() => switchPageView("practice")}
              className={`rounded-xl px-4 py-3 font-black transition-colors ${pageView === "practice" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"}`}
            >
              🎯 Practice
            </button>
            <button
              id="notes-tab"
              type="button"
              role="tab"
              aria-selected={pageView === "notes"}
              aria-controls="notes-panel"
              onClick={() => switchPageView("notes")}
              className={`rounded-xl px-4 py-3 font-black transition-colors ${pageView === "notes" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"}`}
            >
              📖 Lesson notes
            </button>
          </div>
        </div>

        <div id="practice-panel" role="tabpanel" aria-labelledby="practice-tab" hidden={pageView !== "practice"}>
        <section className="mx-auto max-w-5xl px-4 pb-9 pt-8 text-center sm:pt-12">
          <p className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-extrabold text-amber-700">☀️ Topic of the day · {lesson.date}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-slate-800 sm:text-5xl">
            {lesson.titleLead}<br /><span className="text-indigo-600">{lesson.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold text-slate-500">{lesson.intro}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-extrabold text-indigo-600">{lesson.level} level</span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-extrabold text-emerald-600">{lesson.duration}</span>
            <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-extrabold text-rose-600">5 key phrases</span>
          </div>
        </section>

        <StepProgress
          stage={stage}
          maxStage={maxStage}
          lessonComplete={lessonComplete}
          onSelect={goToStage}
        />

        <section id="lesson-panel" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-10" aria-live="polite">
          <div className="mb-6 text-center">
            <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">{stageCopy[stage].eyebrow}</p>
            <h2 className="mt-1 text-3xl font-black text-slate-800">{stageCopy[stage].title}</h2>
            <p className="mx-auto mt-2 max-w-2xl font-semibold text-slate-500">{stageCopy[stage].description}</p>
          </div>

          <div className="card-pop border-indigo-100 p-5 sm:p-8">
            {stage === 0 && (
              <div className="pop-in">
                <Video />
                <button
                  type="button"
                  onClick={() => advance(1)}
                  className="btn-press mt-6 w-full border-indigo-700 bg-indigo-500 px-6 py-4 text-lg text-white hover:bg-indigo-400"
                >
                  I’ve finished listening →
                </button>
              </div>
            )}
            {stage === 1 && <LearnWords onComplete={() => advance(2)} />}
            {stage === 2 && <PracticeWords onComplete={() => advance(3)} />}
            {stage === 3 && (
              <ListeningTest
                onComplete={() => {
                  setLessonComplete(true);
                  setMaxStage(3);
                }}
              />
            )}
          </div>

          {stage > 0 && !lessonComplete && (
            <button type="button" onClick={() => goToStage(stage - 1)} className="mx-auto mt-5 block font-extrabold text-slate-400 hover:text-indigo-600">← Review the previous step</button>
          )}
        </section>
        </div>

        <div id="notes-panel" role="tabpanel" aria-labelledby="notes-tab" hidden={pageView !== "notes"}>
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
    </LessonContext.Provider>
  );
}
