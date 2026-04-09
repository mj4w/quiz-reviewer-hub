import type { Metadata } from "next";
import GenericQuiz from "../components/generic-quiz";
import { quizItems } from "./quiz-data";

export const metadata: Metadata = {
  title: "Public Speaking Quiz",
  description:
    "An interactive reviewer based on GROUP 5 Public Speaking.",
};

export default function PublicSpeakingPage() {
  return (
    <GenericQuiz
      cookieName="public_speaking_quiz"
      eyebrow="Lesson 5 Interactive Reviewer"
      title="Public Speaking Quiz"
      subtitle="Based on the GROUP 5 public speaking PDF. This reviewer covers preparation, structure, confidence-building, visualization, and storytelling."
      items={quizItems}
      accentClasses={{
        hero: "bg-[radial-gradient(circle_at_top_left,#f97316,transparent_30%),radial-gradient(circle_at_bottom_right,#facc15,transparent_24%),linear-gradient(135deg,#111827,#9a3412_56%,#b45309)]",
        progress: "bg-[linear-gradient(90deg,#f97316,#f59e0b)]",
        badgeMc: "bg-amber-100 text-amber-800",
        button:
          "bg-[linear-gradient(135deg,#111827,#ea580c)] shadow-[0_10px_25px_rgba(234,88,12,0.22)]",
        selected: "border-amber-400 bg-amber-50",
        focus: "focus:border-amber-500",
      }}
    />
  );
}
