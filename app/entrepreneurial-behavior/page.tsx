import type { Metadata } from "next";
import QuizClient from "./quiz-client";

export const metadata: Metadata = {
  title: "Entrepreneurial Behavior Quiz",
  description:
    "A 100-item ENTR 101 reviewer based on the Entrepreneurial Behavior PDF module.",
};

export default function EntrepreneurialBehaviorPage() {
  return <QuizClient />;
}
