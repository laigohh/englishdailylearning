import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { SITE_NAME, SITE_URL } from "./data/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const title = "EnglishDailyLearning — A Little English, Every Day";
const description =
  "Build your English with one short daily video, useful vocabulary practice, and a listening test.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    images: [
      {
        url: "/og-home.png",
        width: 1731,
        height: 909,
        alt: "EnglishDailyLearning — A little English, every single day",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-home.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
