import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteNav } from "@/components/ui/SiteNav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "MedRig — Interactive Human Anatomy & Physiology",
    template: "%s · MedRig",
  },
  description:
    "An interactive 3D human anatomy and physiology atlas for high school, nursing and MBBS students. Explore body systems, walk through physiological processes, and test yourself at your own level.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 px-4 py-6 dark:border-slate-800">
          <div className="mx-auto max-w-7xl space-y-1 text-xs text-slate-500 dark:text-slate-400">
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
