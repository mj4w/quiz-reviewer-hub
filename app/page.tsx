import Link from "next/link";
import LandingHero from "./landing-hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe_0%,transparent_26%),linear-gradient(180deg,#f8fbff_0%,#eef4ff_42%,#f8fafc_100%)] px-6 py-10 text-slate-900 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <LandingHero />

        <section className="grid gap-6 lg:grid-cols-2">
          <Link
            href="/medical-office-procedure"
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
              Interactive Quiz
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900">
              Medical Office Procedure Quiz
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Practice with 50 identification and 50 multiple-choice questions,
              answer directly in the website, and check each item instantly.
            </p>
            <div className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
              Open quiz
            </div>
          </Link>

          <Link
            href="/entrepreneurial-behavior"
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">
              Interactive Quiz
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900">
              Entrepreneurial Behavior Quiz
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Practice ENTR 101 using the same 100-item format with direct
              checking, shuffled order, and cookie-based progress saving.
            </p>
            <div className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
              Open quiz
            </div>
          </Link>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <a
            href="/ofad362-medical-office-procedure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
              Attached PDF
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900">
              Open OFAD 362 Module
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              View the original PDF used to prepare the reviewer:
              Medical Terminology, Human Anatomy and Physiology with
              Transcription for Medical Office Administration.
            </p>
            <div className="mt-6 inline-flex rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800">
              Open PDF in new tab
            </div>
          </a>

          <a
            href="/im-entrepreneurial-behavior.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">
              Attached PDF
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900">
              Open Entrepreneurial Behavior Module
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              View the original PDF used to prepare the entrepreneurship reviewer:
              IM - Entrepreneurial Behavior.
            </p>
            <div className="mt-6 inline-flex rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800">
              Open PDF in new tab
            </div>
          </a>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.07)]">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
              Remaining Lessons
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900">
              Group 4, 5, and 6 reviewers
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              These are the remaining lesson PDFs converted into separate
              interactive questionnaire pages with the same direct-answer format.
              Their PDFs are not shown on the landing page.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                Group 4
              </p>
              <h3 className="mt-3 text-l font-black tracking-tight text-slate-900">
                Communication Skills
              </h3>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/communication-skills"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Open quiz
                </Link>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Group 5
              </p>
              <h3 className="mt-3 text-l font-black tracking-tight text-slate-900">
                Public Speaking
              </h3>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/public-speaking"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Open quiz
                </Link>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
                Group 6
              </p>
              <h3 className="mt-3 text-l font-black tracking-tight text-slate-900">
                Persuasion and Negotiating Skills
              </h3>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/persuasion-negotiating-skills"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Open quiz
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
