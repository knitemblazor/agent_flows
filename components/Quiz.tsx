"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

function Question({ q, index }: { q: QuizQuestion; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === q.answerIndex;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="font-semibold">
        <span className="text-slate-400">Q{index + 1}.</span> {q.question}
      </p>
      <div className="mt-3 space-y-2">
        {q.options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === q.answerIndex;
          let cls =
            "w-full rounded-lg border px-3 py-2 text-left text-sm transition ";
          if (!answered) {
            cls += "border-slate-200 hover:border-brand-400 hover:bg-brand-50";
          } else if (isAnswer) {
            cls += "border-emerald-400 bg-emerald-50 text-emerald-800";
          } else if (isPicked) {
            cls += "border-rose-400 bg-rose-50 text-rose-800";
          } else {
            cls += "border-slate-200 opacity-70";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => setPicked(i)}
              className={cls}
            >
              {opt}
              {answered && isAnswer && " ✓"}
              {answered && isPicked && !isAnswer && " ✗"}
            </button>
          );
        })}
      </div>
      {answered && (
        <div
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            correct ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"
          }`}
        >
          <strong>{correct ? "Correct! " : "Not quite. "}</strong>
          {q.explanation}
        </div>
      )}
    </div>
  );
}

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  if (questions.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold">Check your understanding</h2>
      <div className="space-y-4">
        {questions.map((q, i) => (
          <Question key={i} q={q} index={i} />
        ))}
      </div>
    </section>
  );
}
