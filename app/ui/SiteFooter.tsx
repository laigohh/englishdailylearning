import Link from "next/link";
import BrandName from "./BrandName";

const footerLinks = [
  ["Lessons", "/lessons"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
];

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t-2 border-slate-100 bg-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-sm text-slate-500 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <Link href="/" className="font-black text-slate-700 hover:text-indigo-600">
            ☀️ <BrandName />
          </Link>
          <p className="mt-1 font-semibold">A little English every day.</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => (
            <Link key={href} href={href} className="font-bold hover:text-indigo-600">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-slate-100 px-4 py-4 text-center text-xs font-semibold text-slate-400">
        © {new Date().getFullYear()} EnglishDailyLearning. Educational content for independent English learners.
      </div>
    </footer>
  );
}
