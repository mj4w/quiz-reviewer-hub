import type { Metadata } from "next";
import GenericQuiz from "../components/generic-quiz";
import { quizItems } from "./quiz-data";

export const metadata: Metadata = {
  title: "Persuasion and Negotiating Skills Quiz",
  description:
    "An interactive reviewer based on GROUP 6 Lesson 6 Persuasion and Negotiating Skills.",
};

export default function PersuasionNegotiatingSkillsPage() {
  return (
    <GenericQuiz
      cookieName="persuasion_negotiating_skills_quiz"
      eyebrow="Lesson 6 Interactive Reviewer"
      title="Persuasion and Negotiating Skills Quiz"
      subtitle="Based on the GROUP 6 lesson PDF. This reviewer focuses on persuasion, audience awareness, subtle techniques, alternatives, and win-win negotiation."
      items={quizItems}
      accentClasses={{
        hero: "bg-[radial-gradient(circle_at_top_left,#a78bfa,transparent_30%),radial-gradient(circle_at_bottom_right,#2dd4bf,transparent_24%),linear-gradient(135deg,#111827,#6d28d9_56%,#0f766e)]",
        progress: "bg-[linear-gradient(90deg,#8b5cf6,#14b8a6)]",
        badgeMc: "bg-violet-100 text-violet-800",
        button:
          "bg-[linear-gradient(135deg,#111827,#7c3aed)] shadow-[0_10px_25px_rgba(124,58,237,0.22)]",
        selected: "border-violet-400 bg-violet-50",
        focus: "focus:border-violet-500",
      }}
    />
  );
}
