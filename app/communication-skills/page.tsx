import type { Metadata } from "next";
import GenericQuiz from "../components/generic-quiz";
import { quizItems } from "./quiz-data";

export const metadata: Metadata = {
  title: "Communication Skills Quiz",
  description:
    "An interactive reviewer based on GROUP 4 - Lesson 4 Communication Skills.",
};

export default function CommunicationSkillsPage() {
  return (
    <GenericQuiz
      cookieName="communication_skills_quiz"
      eyebrow="Lesson 4 Interactive Reviewer"
      title="Communication Skills Quiz"
      subtitle="Based on the GROUP 4 communication skills PDF. This reviewer focuses on listening, active listening steps, body language, and communication-related behaviors."
      items={quizItems}
      accentClasses={{
        hero: "bg-[radial-gradient(circle_at_top_left,#38bdf8,transparent_30%),radial-gradient(circle_at_bottom_right,#22c55e,transparent_24%),linear-gradient(135deg,#0f172a,#0f766e_56%,#1d4ed8)]",
        progress: "bg-[linear-gradient(90deg,#0ea5e9,#14b8a6)]",
        badgeMc: "bg-sky-100 text-sky-800",
        button:
          "bg-[linear-gradient(135deg,#0f172a,#0ea5e9)] shadow-[0_10px_25px_rgba(14,165,233,0.22)]",
        selected: "border-sky-400 bg-sky-50",
        focus: "focus:border-sky-500",
      }}
    />
  );
}
