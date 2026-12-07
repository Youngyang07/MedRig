import Link from "next/link";

export default function SettingsPage() {
  return <div className="mx-auto max-w-3xl px-4 py-8">
    <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
    <p className="mt-2 text-slate-600 dark:text-slate-400">Manage your MedRig learning experience.</p>
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-xl font-semibold">About MedRig</h2><p className="mt-2 font-semibold">Version 1.0</p><p className="mt-2 text-sm">Simulation-first medical and life sciences learning. Explore, Understand, Simulate, Apply, Master.</p><Link href="/release-notes" className="mt-4 inline-block font-semibold text-teal-700 dark:text-teal-300">Release notes →</Link><p className="mt-4 text-sm">© 2026 MedRig. All rights reserved for original MedRig content.</p><Link href="/copyright" className="mt-2 inline-block text-sm underline">Copyright &amp; asset credits</Link></section>
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900" aria-label="3D anatomy credits">
      <h2 className="text-xl font-semibold">3D anatomy credits</h2>
      <div className="mt-2 text-sm leading-relaxed">            <p>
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
            </p></div>
    </section>
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-xl font-semibold">Learning data</h2>
      <p className="mt-2 text-sm">Study progress and review history are stored in this browser. MedRig does not currently sync them to an account.</p>
      <Link href="/dashboard#dashboard-progress-section" className="mt-4 inline-block font-semibold text-teal-700 dark:text-teal-300">View learning progress →</Link>
    </section>
    <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-xl font-semibold">Appearance</h2>
      <p className="mt-2 text-sm">The learning workspace follows your device colour scheme.</p>
    </section>
  </div>;
}
