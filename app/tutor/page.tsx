import type { Metadata } from "next";
import { TutorChat } from "@/components/TutorChat";

export const metadata: Metadata = {
  title: "AI Tutor · Upskill",
};

export default function TutorPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">🧑‍🏫 Mentor — your AI tutor</h1>
        <p className="mt-1 text-slate-500">
          Powered by Claude. Ask it to explain concepts, quiz you, debug code,
          review your resume, or build a personalized learning plan.
        </p>
      </div>

      <TutorChat
        suggestions={[
          "Build me a 4-week plan to become job-ready in frontend.",
          "Explain Big-O notation like I'm new to programming.",
          "What projects should I build to get an AI engineering job?",
          "Give me 3 mock behavioral interview questions and feedback.",
        ]}
      />

      <p className="text-center text-xs text-slate-400">
        The tutor needs an <code>ANTHROPIC_API_KEY</code> in your environment. See
        the README to set it up.
      </p>
    </div>
  );
}
