"use client";

import { useEffect, useMemo, useState } from "react";

type VocabularyWord = {
  word: string;
  type: string;
  pronunciation: string;
  definition: string;
  example: string;
  accent: string;
};

type ListeningQuestion = {
  question: string;
  options: string[];
  answer: number;
};

const LESSON = {
  id: "2026-07-22-meeting-new-people",
  date: "Wednesday, July 22",
  level: "A2–B1",
  duration: "10 min",
  title: "Meet new people with confidence",
  intro:
    "Learn the friendly phrases English speakers use to start conversations, make a good impression, and leave politely.",
  youtubeId: "-o4QHfgvqRY",
  vocabulary: [
    {
      word: "approach",
      type: "verb",
      pronunciation: "/əˈprəʊtʃ/",
      definition: "to move towards someone in order to speak to them",
      example: "Maya approached the new student and introduced herself.",
      accent: "sky",
    },
    {
      word: "break the ice",
      type: "phrase",
      pronunciation: "/breɪk ði aɪs/",
      definition: "to make people feel more relaxed when they first meet",
      example: "A simple question can help break the ice.",
      accent: "indigo",
    },
    {
      word: "mingle",
      type: "verb",
      pronunciation: "/ˈmɪŋ.ɡəl/",
      definition: "to move around and talk to several people at a social event",
      example: "Try to mingle instead of staying with one friend all evening.",
      accent: "emerald",
    },
    {
      word: "impression",
      type: "noun",
      pronunciation: "/ɪmˈpreʃ.ən/",
      definition: "the opinion or feeling you form about someone",
      example: "Her warm smile made a great first impression.",
      accent: "amber",
    },
    {
      word: "wrap up",
      type: "phrasal verb",
      pronunciation: "/ræp ʌp/",
      definition: "to finish an activity or conversation",
      example: "I should wrap up our chat and get back to work.",
      accent: "rose",
    },
  ] as VocabularyWord[],
  listeningText:
    "At a work event, Maya noticed a new colleague standing alone near the window. She approached him and asked how he was enjoying his first week. The question helped break the ice. They chatted about their projects for a few minutes, and Maya introduced him to two other teammates. Before she left, she said it was lovely to meet him and that she hoped they could talk again soon.",
  listeningQuestions: [
    {
      question: "Where was the new colleague standing?",
      options: ["Near the window", "Beside the entrance", "At the coffee table"],
      answer: 0,
    },
    {
      question: "What did Maya ask him about?",
      options: ["His journey to work", "His first week", "His weekend plans"],
      answer: 1,
    },
    {
      question: "What did Maya do before leaving?",
      options: ["Shared her phone number", "Invited him to lunch", "Said she hoped they could talk again"],
      answer: 2,
    },
  ] as ListeningQuestion[],
};

const ACCENTS: Record<string, string> = {
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  rose: "border-rose-200 bg-rose-50 text-rose-700",
};

const CARD_BORDERS: Record<string, string> = {
  sky: "border-sky-200",
  indigo: "border-indigo-200",
  emerald: "border-emerald-200",
  amber: "border-amber-200",
  rose: "border-rose-200",
};

function speak(text: string, rate = 0.82) {
  if (!("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
  return true;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
          <a href="#top" className="flex items-center gap-2 text-lg font-black text-indigo-600 sm:text-xl">
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500 text-lg text-white shadow-sm">
              ☀️
            </span>
            <span>English<span className="text-amber-500">Daily</span></span>
          </a>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            <a href="#video" className="rounded-xl bg-indigo-50 px-4 py-2 font-bold text-indigo-600">Today</a>
            <a href="#vocabulary" className="rounded-xl px-4 py-2 font-bold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600">Vocabulary</a>
            <a href="#listening" className="rounded-xl px-4 py-2 font-bold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600">Listening</a>
          </nav>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            <span className="text-2xl leading-none" aria-hidden>{menuOpen ? "×" : "≡"}</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 bg-white/95 pt-16 backdrop-blur-lg transition-opacity md:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav className="mx-auto flex h-full max-w-md flex-col justify-center gap-2 px-6 pb-24" aria-label="Mobile navigation">
          {[
            ["▶️", "Today’s lesson", "#video"],
            ["📚", "Vocabulary", "#vocabulary"],
            ["🎧", "Listening test", "#listening"],
          ].map(([emoji, label, href]) => (
            <a
              key={href}
              href={href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-5 py-4 text-2xl font-black text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
            >
              <span aria-hidden className="mr-3">{emoji}</span>{label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

function VocabularyPractice({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = LESSON.vocabulary[index];
  const options = useMemo(() => {
    const others = LESSON.vocabulary.filter((_, wordIndex) => wordIndex !== index);
    return [question, others[(index + 1) % others.length], others[(index + 2) % others.length]]
      .map((word) => word.definition)
      .sort((a, b) => a.localeCompare(b));
  }, [index, question]);
  const correctIndex = options.indexOf(question.definition);

  function choose(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === correctIndex) setScore((value) => value + 1);
  }

  function next() {
    if (index === LESSON.vocabulary.length - 1) {
      setFinished(true);
      onComplete();
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="pop-in rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
        <div className="text-4xl" aria-hidden>🌟</div>
        <h3 className="mt-2 text-xl font-black text-slate-800">Vocabulary complete!</h3>
        <p className="mt-1 font-bold text-slate-500">You scored {score} out of {LESSON.vocabulary.length}.</p>
        <button type="button" onClick={restart} className="btn-press mt-5 border-slate-300 bg-white px-5 py-2.5 text-slate-600">Try again</button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="text-sm font-extrabold text-slate-500">Word {index + 1} of {LESSON.vocabulary.length}</span>
        <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-100" aria-hidden>
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${((index + 1) / LESSON.vocabulary.length) * 100}%` }} />
        </div>
      </div>
      <h3 className="text-xl font-black text-slate-800">What does <span className="text-indigo-600">“{question.word}”</span> mean?</h3>
      <div className="mt-5 grid gap-3">
        {options.map((option, optionIndex) => {
          const isCorrect = selected !== null && optionIndex === correctIndex;
          const isWrong = selected === optionIndex && optionIndex !== correctIndex;
          return (
            <button
              type="button"
              key={option}
              onClick={() => choose(optionIndex)}
              disabled={selected !== null}
              className={`rounded-2xl border-2 p-4 text-left font-bold transition-colors ${isCorrect ? "border-emerald-400 bg-emerald-50 text-emerald-700" : isWrong ? "border-rose-300 bg-rose-50 text-rose-700" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50"}`}
            >
              <span className="mr-3 inline-grid h-7 w-7 place-items-center rounded-lg bg-white text-sm shadow-sm">{String.fromCharCode(65 + optionIndex)}</span>
              {option}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="pop-in mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-indigo-100 bg-indigo-50 p-4 sm:flex-row sm:items-center">
          <p className="font-extrabold text-slate-700">{selected === correctIndex ? "Nice work — that’s right! 🎉" : `Almost! “${question.word}” means ${question.definition}.`}</p>
          <button type="button" onClick={next} className="btn-press shrink-0 border-indigo-700 bg-indigo-500 px-5 py-2.5 text-white hover:bg-indigo-400">
            {index === LESSON.vocabulary.length - 1 ? "See result" : "Next word"} →
          </button>
        </div>
      )}
    </div>
  );
}

function ListeningTest({ onComplete }: { onComplete: () => void }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const score = LESSON.listeningQuestions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);

  function submit() {
    setSubmitted(true);
    onComplete();
  }

  function replay() {
    setAudioError(!speak(LESSON.listeningText, 0.8));
  }

  return (
    <div>
      <div className="rounded-3xl border-2 border-indigo-100 bg-indigo-50 p-5 sm:p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">Listen twice if you need to</p>
            <h3 className="mt-1 text-xl font-black text-slate-800">A conversation at work</h3>
          </div>
          <button type="button" onClick={replay} className="btn-press border-indigo-700 bg-indigo-500 px-6 py-3 text-white hover:bg-indigo-400">▶ Play audio</button>
        </div>
        {audioError && <p className="mt-3 text-sm font-bold text-rose-600" role="alert">Audio playback is not supported in this browser.</p>}
      </div>

      <div className="mt-7 grid gap-7">
        {LESSON.listeningQuestions.map((question, questionIndex) => (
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
          disabled={Object.keys(answers).length !== LESSON.listeningQuestions.length}
          className="btn-press mt-7 w-full border-indigo-700 bg-indigo-500 px-6 py-3.5 text-white hover:bg-indigo-400 sm:w-auto"
        >
          Check my answers
        </button>
      ) : (
        <div className="pop-in mt-7 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
          <div className="text-4xl" aria-hidden>{score === 3 ? "🏆" : "👏"}</div>
          <h3 className="mt-2 text-xl font-black text-slate-800">Listening test complete!</h3>
          <p className="mt-1 font-bold text-slate-500">You got {score} out of {LESSON.listeningQuestions.length} correct.</p>
        </div>
      )}
    </div>
  );
}

export default function DailyLesson() {
  const [vocabularyComplete, setVocabularyComplete] = useState(false);
  const [listeningComplete, setListeningComplete] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const completed = Number(vocabularyComplete) + Number(listeningComplete);

  useEffect(() => {
    try {
      const progress = JSON.parse(localStorage.getItem(`lesson:${LESSON.id}`) || "{}");
      setVocabularyComplete(Boolean(progress.vocabularyComplete));
      setListeningComplete(Boolean(progress.listeningComplete));
    } catch {
      // A private browsing policy can make local storage unavailable.
    } finally {
      setProgressLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    try {
      localStorage.setItem(`lesson:${LESSON.id}`, JSON.stringify({ vocabularyComplete, listeningComplete }));
    } catch {
      // Progress simply remains session-only when storage is unavailable.
    }
  }, [progressLoaded, vocabularyComplete, listeningComplete]);

  return (
    <div id="top" className="min-h-screen">
      <Header />

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-9 pt-12 text-center sm:pt-16">
          <p className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-extrabold text-amber-700">☀️ Today’s lesson · {LESSON.date}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-slate-800 sm:text-5xl">Meet new people<br /><span className="text-indigo-600">with confidence.</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold text-slate-500">{LESSON.intro}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-extrabold text-indigo-600">{LESSON.level} level</span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-extrabold text-emerald-600">{LESSON.duration}</span>
            <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-extrabold text-rose-600">5 key phrases</span>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4" aria-label="Lesson progress">
          <div className="card-pop border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-extrabold text-slate-500">Today’s progress</p>
                <p className="font-black text-slate-800">{completed === 2 ? "Lesson complete — brilliant work!" : `${completed} of 2 activities finished`}</p>
              </div>
              <span className="text-2xl" aria-hidden>{completed === 2 ? "🏆" : "🌱"}</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-indigo-500 transition-all duration-300" style={{ width: `${completed * 50}%` }} />
            </div>
          </div>
        </section>

        <section id="video" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-10" aria-labelledby="video-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">Step 1</p>
              <h2 id="video-heading" className="mt-1 text-2xl font-black text-slate-800">Watch today’s video</h2>
            </div>
            <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-sm font-extrabold text-slate-500 sm:block">Use subtitles if needed</span>
          </div>
          <div className="card-pop overflow-hidden border-indigo-100 bg-slate-950 p-2 sm:p-3">
            <div className="aspect-video overflow-hidden rounded-[1.15rem]">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${LESSON.youtubeId}?rel=0`}
                title={LESSON.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <p className="mt-3 text-center text-sm font-bold text-slate-400">Watch once for the big idea. Then come back for the key vocabulary.</p>
        </section>

        <section id="vocabulary" className="scroll-mt-24 bg-white/60 py-12" aria-labelledby="vocabulary-heading">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center">
              <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">Step 2</p>
              <h2 id="vocabulary-heading" className="mt-1 text-3xl font-black text-slate-800">Meet today’s vocabulary</h2>
              <p className="mx-auto mt-2 max-w-xl font-semibold text-slate-500">Listen to each word, read it in context, then test your memory.</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LESSON.vocabulary.map((item, index) => (
                <article key={item.word} className={`card-pop ${CARD_BORDERS[item.accent]} p-5 ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xl font-black text-slate-800">{item.word}</p>
                      <p className="mt-0.5 text-sm font-bold text-slate-400">{item.pronunciation}</p>
                    </div>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-extrabold ${ACCENTS[item.accent]}`}>{item.type}</span>
                  </div>
                  <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-600">{item.definition}</p>
                  <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm font-bold italic leading-relaxed text-slate-500">“{item.example}”</p>
                  <button type="button" onClick={() => speak(item.word, 0.72)} className="mt-4 font-extrabold text-indigo-600 hover:text-indigo-500" aria-label={`Hear ${item.word}`}>🔊 Hear it</button>
                </article>
              ))}
            </div>

            <div className="card-pop mt-8 border-indigo-100 p-5 sm:p-8">
              <div className="mb-6">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-700">Quick practice</span>
                <h3 className="mt-3 text-2xl font-black text-slate-800">Can you remember the meanings?</h3>
              </div>
              <VocabularyPractice onComplete={() => setVocabularyComplete(true)} />
            </div>
          </div>
        </section>

        <section id="listening" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14" aria-labelledby="listening-heading">
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">Step 3</p>
            <h2 id="listening-heading" className="mt-1 text-3xl font-black text-slate-800">Finish with a listening test</h2>
            <p className="mx-auto mt-2 max-w-xl font-semibold text-slate-500">Listen carefully and choose the best answer. The audio uses today’s vocabulary.</p>
          </div>
          <div className="card-pop mt-8 border-indigo-100 p-5 sm:p-8">
            <ListeningTest onComplete={() => setListeningComplete(true)} />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-6">
          <div className="rounded-3xl border-2 border-amber-100 bg-amber-50 p-6 text-center sm:p-9">
            <div className="text-4xl" aria-hidden>📅</div>
            <h2 className="mt-3 text-2xl font-black text-slate-800">A new lesson is waiting tomorrow</h2>
            <p className="mx-auto mt-2 max-w-lg font-semibold text-slate-500">Ten focused minutes a day adds up. Bookmark this page and keep your streak growing.</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-press mt-6 border-amber-600 bg-amber-400 px-6 py-3 text-amber-950 hover:bg-amber-300">Back to the top ↑</button>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t-2 border-slate-100 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row">
          <p className="font-bold">☀️ EnglishDaily — a little English every day.</p>
          <nav className="flex flex-wrap justify-center gap-4" aria-label="Footer navigation">
            <a href="#video" className="font-semibold hover:text-indigo-600">Today</a>
            <a href="#vocabulary" className="font-semibold hover:text-indigo-600">Vocabulary</a>
            <a href="#listening" className="font-semibold hover:text-indigo-600">Listening</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
