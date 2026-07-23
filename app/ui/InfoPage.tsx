import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function InfoPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <header className="border-b-2 border-indigo-100 bg-indigo-50/60">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:py-20">
            <p className="text-sm font-extrabold uppercase tracking-wider text-indigo-500">{eyebrow}</p>
            <h1 className="mt-2 text-4xl font-black text-slate-800 sm:text-5xl">{title}</h1>
            <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-500">{intro}</p>
          </div>
        </header>
        <article className="prose-copy mx-auto max-w-3xl px-4 py-12 sm:py-16">{children}</article>
      </main>
      <SiteFooter />
    </div>
  );
}
