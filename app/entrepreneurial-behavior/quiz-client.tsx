"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { quizItems } from "./quiz-data";

type SavedState = {
  answers: Record<number, string>;
  checked: number[];
};

type FeedbackState = {
  isCorrect: boolean;
  correctAnswer: string;
};

type QuizState = {
  answers: Record<number, string>;
  checked: Record<number, FeedbackState>;
  hasLoaded: boolean;
};

const COOKIE_NAME = "entrepreneurial_behavior_quiz";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 14;

function normalizeAnswer(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function shuffleItems<T>(items: T[]) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function parseCookie(): SavedState {
  if (typeof document === "undefined") {
    return { answers: {}, checked: [] };
  }

  const parts = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));

  if (!parts) {
    return { answers: {}, checked: [] };
  }

  try {
    const parsed = JSON.parse(decodeURIComponent(parts.split("=")[1]));
    return {
      answers: parsed.answers ?? {},
      checked: Array.isArray(parsed.checked) ? parsed.checked : [],
    };
  } catch {
    return { answers: {}, checked: [] };
  }
}

function writeCookie(state: SavedState) {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
    JSON.stringify(state),
  )}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

export default function QuizClient() {
  const [shuffledQuizItems, setShuffledQuizItems] = useState(quizItems);
  const [state, setState] = useState<QuizState>({
    answers: {},
    checked: {},
    hasLoaded: false,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShuffledQuizItems(shuffleItems(quizItems));

    const saved = parseCookie();
    const restoredChecked = Object.fromEntries(
      saved.checked.map((id) => {
        const item = quizItems.find((entry) => entry.id === id);
        const answer = saved.answers[id] ?? "";
        const isCorrect =
          item !== undefined &&
          normalizeAnswer(answer) === normalizeAnswer(item.answer);

        return [
          id,
          {
            isCorrect,
            correctAnswer: item?.answer ?? "",
          },
        ];
      }),
    ) as Record<number, FeedbackState>;

    setState({
      answers: saved.answers,
      checked: restoredChecked,
      hasLoaded: true,
    });
  }, []);

  useEffect(() => {
    if (!state.hasLoaded) {
      return;
    }

    writeCookie({
      answers: state.answers,
      checked: Object.keys(state.checked).map((key) => Number(key)),
    });
  }, [state]);

  const stats = useMemo(() => {
    const checkedIds = Object.keys(state.checked).map(Number);
    const correct = checkedIds.filter((id) => state.checked[id]?.isCorrect).length;
    const answered = Object.values(state.answers).filter((value) =>
      value.trim(),
    ).length;

    return {
      total: shuffledQuizItems.length,
      answered,
      checked: checkedIds.length,
      correct,
    };
  }, [shuffledQuizItems.length, state]);

  const completionPercent =
    stats.total === 0 ? 0 : Math.round((stats.answered / stats.total) * 100);
  const accuracyPercent =
    stats.checked === 0 ? 0 : Math.round((stats.correct / stats.checked) * 100);

  function updateAnswer(id: number, value: string) {
    setState((current) => {
      const nextChecked = { ...current.checked };

      if (id in nextChecked) {
        delete nextChecked[id];
      }

      return {
        ...current,
        answers: {
          ...current.answers,
          [id]: value,
        },
        checked: nextChecked,
      };
    });
  }

  function checkAnswer(id: number) {
    const item = quizItems.find((entry) => entry.id === id);

    if (!item) {
      return;
    }

    const userAnswer = state.answers[id] ?? "";
    const isCorrect =
      normalizeAnswer(userAnswer) === normalizeAnswer(item.answer);

    setState((current) => ({
      ...current,
      checked: {
        ...current.checked,
        [id]: {
          isCorrect,
          correctAnswer: item.answer,
        },
      },
    }));
  }

  function clearProgress() {
    setState({
      answers: {},
      checked: {},
      hasLoaded: true,
    });
    document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe_0%,transparent_26%),linear-gradient(180deg,#f8fbff_0%,#eef4ff_42%,#f8fafc_100%)] px-4 py-8 text-slate-900 sm:px-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:border-slate-400 hover:bg-slate-50"
          >
            <span aria-hidden="true">←</span>
            <span>Back to landing page</span>
          </Link>
        </div>

        <section className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.08)]">
          <div className="bg-[radial-gradient(circle_at_top_left,#f59e0b,transparent_30%),radial-gradient(circle_at_bottom_right,#34d399,transparent_24%),linear-gradient(135deg,#111827,#92400e_56%,#065f46)] px-8 py-10 text-white">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-100">
                  ENTR 101 Interactive Reviewer
                </p>
                <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
                  Entrepreneurial Behavior Quiz
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-amber-50 sm:text-base">
                  This second reviewer uses the same quiz format: 100 items,
                  shuffled on each visit, checked directly on the page, and saved
                  in a browser cookie on this device.
                </p>
              </div>

              <div className="grid min-w-full gap-3 sm:grid-cols-2 lg:min-w-[22rem]">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-100">
                    Completion
                  </p>
                  <p className="mt-2 text-3xl font-black">{completionPercent}%</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-100">
                    Accuracy
                  </p>
                  <p className="mt-2 text-3xl font-black">{accuracyPercent}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span>Progress</span>
                <span>
                  {stats.answered}/{stats.total}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#f59e0b,#10b981)] transition-[width] duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Total
                </p>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  {stats.total}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Answered
                </p>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  {stats.answered}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Checked
                </p>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  {stats.checked}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Correct
                </p>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  {stats.correct}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sticky top-4 z-10 rounded-[1.75rem] border border-slate-200/80 bg-white/90 px-5 py-4 shadow-[0_18px_55px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Quiz notes
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Identification answers ignore capitalization and extra spaces.
                Changing an answer clears the previous check for that card.
              </p>
            </div>
            <button
              type="button"
              onClick={clearProgress}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
            >
              Reset cookie progress
            </button>
          </div>
        </section>

        <section className="grid gap-5">
          {shuffledQuizItems.map((item, index) => {
            const feedback = state.checked[item.id];
            const answerValue = state.answers[item.id] ?? "";

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <div className="border-b border-slate-100 bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] px-5 py-5 sm:px-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
                          Question
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${
                            item.type === "Identification"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          Card {index + 1}
                        </span>
                      </div>
                      <h2 className="max-w-4xl text-lg font-bold leading-8 tracking-tight text-slate-900 sm:text-xl">
                        {item.question}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => checkAnswer(item.id)}
                      className="rounded-full bg-[linear-gradient(135deg,#111827,#d97706)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(217,119,6,0.22)] transition hover:brightness-110"
                    >
                      Check answer
                    </button>
                  </div>
                </div>

                <div className="px-5 py-5 sm:px-6 sm:py-6">
                  {item.type === "Identification" ? (
                    <div>
                      <input
                        type="text"
                        value={answerValue}
                        onChange={(event) =>
                          updateAnswer(item.id, event.target.value)
                        }
                        placeholder="Type your answer here"
                        className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:bg-white"
                      />
                    </div>
                  ) : (
                    <fieldset className="space-y-3">
                      {item.choices?.map((choice, choiceIndex) => (
                        <label
                          key={choice}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm text-slate-700 transition ${
                            answerValue === choice
                              ? "border-amber-400 bg-amber-50"
                              : "border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${item.id}`}
                            value={choice}
                            checked={answerValue === choice}
                            onChange={(event) =>
                              updateAnswer(item.id, event.target.value)
                            }
                            className="mt-1"
                          />
                          <span>
                            <span className="mr-2 font-semibold text-slate-500">
                              {String.fromCharCode(65 + choiceIndex)}.
                            </span>
                            {choice}
                          </span>
                        </label>
                      ))}
                    </fieldset>
                  )}

                  {feedback ? (
                    <div
                      className={`mt-5 rounded-2xl border px-4 py-3.5 text-sm ${
                        feedback.isCorrect
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-rose-200 bg-rose-50 text-rose-800"
                      }`}
                    >
                      <p className="font-semibold">
                        {feedback.isCorrect ? "Correct" : "Incorrect"}
                      </p>
                      {!feedback.isCorrect ? (
                        <p className="mt-1">
                          Correct answer:{" "}
                          <span className="font-semibold">
                            {feedback.correctAnswer}
                          </span>
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
