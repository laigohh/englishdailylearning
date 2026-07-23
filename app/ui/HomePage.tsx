"use client";

import Link from "next/link";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

const TODAY_URL = "/daily/2026-07-22";

const METHOD = [
  {
    number: "01",
    emoji: "▶️",
    title: "Listen",
    text: "Start with a short video and focus on the main idea—not every single word.",
    color: "border-sky-200 bg-sky-50",
    numberColor: "text-sky-600",
  },
  {
    number: "02",
    emoji: "📚",
    title: "Learn",
    text: "Meet the key vocabulary with clear definitions, IPA, examples, and pronunciation.",
    color: "border-indigo-200 bg-indigo-50",
    numberColor: "text-indigo-600",
  },
  {
    number: "03",
    emoji: "✏️",
    title: "Practise",
    text: "Make the words stick with quick matching and listen-and-type activities.",
    color: "border-amber-200 bg-amber-50",
    numberColor: "text-amber-600",
  },
  {
    number: "04",
    emoji: "🎧",
    title: "Test",
    text: "Listen again, answer comprehension questions, and see how much more you understand.",
    color: "border-emerald-200 bg-emerald-50",
    numberColor: "text-emerald-600",
  },
];

function LessonPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -left-5 -top-5 h-20 w-20 rounded-3xl bg-amber-200/60" aria-hidden />
      <div className="absolute -bottom-5 -right-4 h-28 w-28 rounded-full bg-indigo-200/50" aria-hidden />
      <div className="card-pop relative border-indigo-100 p-4 shadow-xl shadow-indigo-100/50 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">Today · A2–B1</p>
            <h2 className="mt-1 text-xl font-black text-slate-800">Meet new people with confidence</h2>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-700">10 min</span>
        </div>

        <div className="mt-4 grid aspect-video place-items-center rounded-2xl bg-slate-800">
          <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full border-4 border-white/20 bg-white text-2xl text-indigo-600 shadow-lg">▶</span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            ["▶️", "Listen"],
            ["📚", "Learn"],
            ["✏️", "Practise"],
            ["🎧", "Test"],
          ].map(([emoji, label], index) => (
            <div key={label} className={`rounded-xl border-2 px-1 py-2 text-center ${index === 0 ? "border-indigo-200 bg-indigo-50" : "border-slate-100 bg-slate-50"}`}>
              <span className="block text-base" aria-hidden>{emoji}</span>
              <span className={`mt-1 block text-[10px] font-extrabold sm:text-xs ${index === 0 ? "text-indigo-600" : "text-slate-400"}`}>{label}</span>
            </div>
          ))}
        </div>

        <Link href={TODAY_URL} className="btn-press mt-4 block w-full border-indigo-700 bg-indigo-500 px-5 py-3 text-center text-white hover:bg-indigo-400">Start today’s lesson →</Link>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-14 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
            <div className="text-center lg:text-left">
              <p className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-extrabold text-amber-700">Free daily English · Levels A1–B2</p>
              <h1 className="mt-5 text-4xl font-black leading-[1.08] text-slate-800 sm:text-6xl">A little English,<br /><span className="text-indigo-600">every single day.</span></h1>
              <p className="mx-auto mt-5 max-w-xl text-lg font-semibold leading-relaxed text-slate-500 lg:mx-0">Turn the videos you watch into English you can actually use. One topic, useful vocabulary, and a short listening challenge every day.</p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link href={TODAY_URL} className="btn-press border-indigo-700 bg-indigo-500 px-7 py-4 text-lg text-white hover:bg-indigo-400">Start today’s lesson →</Link>
                <a href="#how-it-works" className="btn-press border-slate-300 bg-white px-7 py-4 text-lg text-slate-600 hover:bg-slate-50">See how it works</a>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-bold text-slate-400 lg:justify-start">
                <span>✓ No sign-up</span>
                <span>✓ About 10 minutes</span>
                <span>✓ New lesson daily</span>
              </div>
            </div>

            <LessonPreview />
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-20 border-y-2 border-indigo-100 bg-indigo-50/60 py-14 sm:py-20" aria-labelledby="method-heading">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center">
              <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">A simple daily rhythm</p>
              <h2 id="method-heading" className="mt-2 text-3xl font-black text-slate-800 sm:text-4xl">Four steps. One stronger listener.</h2>
              <p className="mx-auto mt-3 max-w-2xl font-semibold text-slate-500">Each lesson helps you notice new words, remember them, and hear them more clearly the second time.</p>
            </div>

            <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {METHOD.map((step) => (
                <li key={step.number} className={`rounded-3xl border-2 p-5 ${step.color}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-black ${step.numberColor}`}>{step.number}</span>
                    <span className="text-2xl" aria-hidden>{step.emoji}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black text-slate-800">{step.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-14 sm:py-20" aria-labelledby="today-heading">
          <div className="grid items-center gap-8 rounded-3xl border-2 border-amber-100 bg-amber-50 p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-amber-600">Today’s topic</p>
              <h2 id="today-heading" className="mt-2 text-3xl font-black text-slate-800">Meet new people with confidence</h2>
              <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-slate-600">Learn how to approach someone, break the ice, make a warm first impression, and wrap up a conversation naturally.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["approach", "break the ice", "mingle", "impression", "wrap up"].map((word) => (
                  <span key={word} className="rounded-full border border-amber-200 bg-white px-3 py-1 text-sm font-extrabold text-amber-700">{word}</span>
                ))}
              </div>
            </div>
            <Link href={TODAY_URL} className="btn-press whitespace-nowrap border-amber-600 bg-amber-400 px-7 py-4 text-center text-lg text-amber-950 hover:bg-amber-300">Practise now →</Link>
          </div>
        </section>

        <section className="bg-white/70 py-14 sm:py-20" aria-labelledby="habit-heading">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center">
              <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">Made for real life</p>
              <h2 id="habit-heading" className="mt-2 text-3xl font-black text-slate-800">Small enough to do. Useful enough to remember.</h2>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-3">
              {[
                ["⏱️", "Ten focused minutes", "A complete lesson fits into a coffee break, commute, or quiet moment at home."],
                ["💬", "English people use", "Learn vocabulary in the context of natural conversations—not isolated word lists."],
                ["✨", "Immediate feedback", "Know what you understood, review mistakes, and finish each day with a clear win."],
              ].map(([emoji, title, text]) => (
                <article key={title} className="card-pop border-slate-200 p-6 text-center">
                  <span className="text-4xl" aria-hidden>{emoji}</span>
                  <h3 className="mt-4 text-xl font-black text-slate-800">{title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-500">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
          <div className="rounded-3xl border-2 border-indigo-100 bg-indigo-50 p-7 text-center sm:p-12">
            <span className="text-5xl" aria-hidden>☀️</span>
            <h2 className="mt-4 text-3xl font-black text-slate-800">Ready for today’s English?</h2>
            <p className="mx-auto mt-3 max-w-lg font-semibold text-slate-500">Start with one video. Finish knowing five useful expressions—and understanding more than you did ten minutes ago.</p>
            <Link href={TODAY_URL} className="btn-press mt-7 inline-block border-indigo-700 bg-indigo-500 px-8 py-4 text-lg text-white hover:bg-indigo-400">Start today’s lesson →</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
