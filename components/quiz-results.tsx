"use client";

import { RotateCcw, Trophy } from "lucide-react";
import type { Question } from "@/lib/questions";

export function QuizResults({
  questions,
  answers,
  onRestart,
}: {
  questions: Question[];
  answers: (number | null)[];
  onRestart: () => void;
}) {
  const score = questions.reduce(
    (acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  let message = "Keep practicing — you'll get there!";
  if (percent === 100) message = "Perfect score! You're a true QuizMaster.";
  else if (percent >= 75) message = "Great job! Impressive knowledge.";
  else if (percent >= 50) message = "Nice work — solid effort.";

  return (
    <div className="animate-pop-in flex flex-col items-center text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-accent/20">
        <Trophy className="h-8 w-8" aria-hidden="true" />
      </div>

      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Quiz Complete!</h2>
      <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{message}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-5xl font-bold text-primary">{score}</span>
        <span className="text-2xl text-muted-foreground">/ {total}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{percent}% correct</p>

      <ul className="mt-8 w-full space-y-2 text-left">
        {questions.map((q, i) => {
          const correct = answers[i] === q.correctIndex;
          return (
            <li
              key={q.id}
              className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3"
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  correct
                    ? "bg-success text-success-foreground"
                    : "bg-danger text-danger-foreground"
                }`}
              >
                {correct ? "✓" : "✕"}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug">{q.question}</p>
                {!correct && (
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Correct answer: {q.options[q.correctIndex]}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <button
        onClick={onRestart}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-[1.01] active:scale-[0.99]"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Try Again
      </button>
    </div>
  );
}
