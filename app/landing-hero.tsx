"use client";

import { useState } from "react";

export default function LandingHero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.14)]">
      <div className="relative bg-[radial-gradient(circle_at_top_left,#60a5fa,transparent_30%),radial-gradient(circle_at_bottom_right,#34d399,transparent_24%),linear-gradient(135deg,#0f172a,#1d4ed8_58%,#0f766e)] px-8 py-10 text-white">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
             Quiz reviewer hub
          </p>

          <div className="relative">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-label="Open gift message"
              onClick={() => setIsOpen((current) => !current)}
              className="gift-pop inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur transition hover:bg-white/15"
            >
              <span className="gift-pop__orb" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13" />
                  <path d="M4 12h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                  <path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C10.8 3 12 8 12 8Z" />
                  <path d="M12 8h3.5a2.5 2.5 0 1 0 0-5C13.2 3 12 8 12 8Z" />
                </svg>
              </span>
            </button>

            {isOpen ? (
              <div className="animate-[giftPanel_220ms_ease-out] absolute right-0 top-[calc(100%+0.9rem)] z-10 w-[min(24rem,80vw)] rounded-[1.5rem] border border-white/20 bg-white px-5 py-5 text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.24)]">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#dbeafe,#dcfce7)] text-sky-700">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="8" width="18" height="4" rx="1" />
                      <path d="M12 8v13" />
                      <path d="M4 12h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                      <path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C10.8 3 12 8 12 8Z" />
                      <path d="M12 8h3.5a2.5 2.5 0 1 0 0-5C13.2 3 12 8 12 8Z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                      For Robelyn
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      This is Robelyn&apos;s quiz questionnaire. Good luck on your
                      upcoming quiz next week!
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl">
          Quiz reviewer hub for your upcoming lessons
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-100 sm:text-lg">
          Use this landing page as your main reviewer hub. Open any interactive
          quiz here, and access the attached PDFs only for the two core modules
          already included below.
        </p>
      </div>

      <div className="grid gap-4 px-8 py-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Quiz Mode
          </p>
          <p className="mt-2 text-3xl font-black text-slate-900">5</p>
          <p className="mt-2 text-sm text-slate-600">
            Interactive quiz pages available
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Source
          </p>
          <p className="mt-2 text-3xl font-black text-slate-900">2 PDFs</p>
          <p className="mt-2 text-sm text-slate-600">
            Attached only for the two main modules
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Shuffle
          </p>
          <p className="mt-2 text-3xl font-black text-slate-900">Live</p>
          <p className="mt-2 text-sm text-slate-600">
            Question order changes on each visit
          </p>
        </div>
      </div>
    </section>
  );
}
