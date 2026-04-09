import type { Metadata } from "next";
import QuizClient from "./quiz-client";

export const metadata: Metadata = {
  title: "Medical Office Procedure Quiz",
  description:
    "A 100-item OFAD 362 reviewer based on the medical terminology and anatomy module.",
};

export default function MedicalOfficeProcedurePage() {
  return <QuizClient />;
}
