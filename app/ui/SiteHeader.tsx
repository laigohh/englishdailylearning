"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandName from "./BrandName";

const TODAY_URL = "/daily/2026-07-22";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "All lessons", href: "/lessons" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const onDailyLesson = pathname.startsWith("/daily/");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b-2 border-slate-100 bg-white/95 backdrop-blur-lg">
        <div className="mx-auto flex h-[4.5rem] max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-black text-indigo-600 sm:text-xl" aria-label="EnglishDailyLearning home">
            <span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 text-lg text-white shadow-sm">☀️</span>
            <span><BrandName /></span>
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {primaryLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-2 font-bold transition-colors ${active ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href={TODAY_URL}
              aria-current={onDailyLesson ? "page" : undefined}
              className={`btn-press hidden px-4 py-2.5 text-sm sm:inline-flex ${onDailyLesson ? "border-emerald-700 bg-emerald-500 text-white" : "border-indigo-700 bg-indigo-500 text-white hover:bg-indigo-400"}`}
            >
              <span className="hidden md:inline">Today’s lesson&nbsp;</span><span aria-hidden>→</span>
            </Link>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-slate-100 text-slate-600 transition-colors hover:border-indigo-100 hover:bg-indigo-50 hover:text-indigo-600 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-mobile-menu"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            >
              <span className="text-2xl leading-none" aria-hidden>{menuOpen ? "×" : "≡"}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 top-[4.5rem] z-40 bg-white/98 px-4 py-6 backdrop-blur-lg transition-opacity lg:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav className="mx-auto flex max-w-5xl flex-col gap-2" aria-label="Mobile navigation">
          {primaryLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`rounded-2xl px-5 py-4 text-xl font-black ${active ? "bg-indigo-50 text-indigo-600" : "text-slate-600 hover:bg-slate-50"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={TODAY_URL}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-current={onDailyLesson ? "page" : undefined}
            className={`btn-press mt-2 px-5 py-4 text-center text-lg ${onDailyLesson ? "border-emerald-700 bg-emerald-500 text-white" : "border-indigo-700 bg-indigo-500 text-white"}`}
          >
            Today’s lesson →
          </Link>
          <div className="mt-4 flex gap-5 border-t-2 border-slate-100 px-5 pt-5 text-sm font-bold text-slate-400">
            <Link href="/contact" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="hover:text-indigo-600">Contact</Link>
            <Link href="/privacy" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="hover:text-indigo-600">Privacy</Link>
          </div>
        </nav>
      </div>
    </>
  );
}
