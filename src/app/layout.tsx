import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { Archivo, Newsreader } from "next/font/google";

import { SiteNav } from "@/components/ui/SiteNav";
import "./globals.css";
import "./dashboard/dashboard.css";

/**
 * Two voices. Newsreader is the textbook — it carries headings, area
 * names and anything being taught. Archivo is the instrument — every
 * number, count and control, with the even numerals a revision queue
 * needs so figures line up down a column.
 */
const sans = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["wdth"],
});
const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "MedRig 1.0 — 3D Models & Simulations for the Life Sciences",
    template: "%s · MedRig",
  },
  other: { copyright: "© 2026 MedRig. All rights reserved for original MedRig content." },
  description:
    "A dynamic education platform built on 3D models and simulations. Explore the human body in three dimensions, step through physiological processes as they happen, and revise across medicine, nursing and the life sciences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col"
        style={{ backgroundColor: "var(--paper)", color: "var(--ink)" }}
      >
        <Script src="/study-time.js" strategy="afterInteractive" />
        <SiteNav>{children}</SiteNav>
        <footer className="border-t border-slate-200 px-4 py-6 dark:border-slate-800">
          <div className="mx-auto max-w-7xl space-y-1 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-semibold">© 2026 MedRig. All rights reserved.</p>
            <p>MedRig · Version 1.0 · <Link href="/copyright" className="underline">Copyright &amp; asset credits</Link></p>
            <p>
              <strong className="font-semibold text-slate-600 dark:text-slate-300">
                For study only.
              </strong>{" "}
              MedRig is an educational tool. It is not a clinical reference and must
              not be used to diagnose or treat anyone. Always check your prescribed
              textbook and your institution&apos;s protocols.
            </p>
            <p>
              3D anatomy is derived from{" "}
              <a
                href="https://lifesciencedb.jp/bp3d/"
                className="underline hover:text-slate-700 dark:hover:text-slate-300"
                rel="noopener noreferrer"
                target="_blank"
              >
                BodyParts3D
              </a>
              , &copy; The Database Center for Life Science, licensed{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                className="underline hover:text-slate-700 dark:hover:text-slate-300"
                rel="noopener noreferrer"
                target="_blank"
              >
                CC BY 4.0
              </a>
              . Structures the model does not yet include are drawn as approximate
              shapes and labelled as such.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
