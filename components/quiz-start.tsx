"use client";

import { Brain, CheckCircle2, Clock, ListChecks } from "lucide-react";

export function QuizStart({
  totalQuestions,
  onStart,
}: {
  totalQuestions: number;
  onStart: () => void;
}) {
  return (
    <div className="animate-pop-in flex flex-col items-center text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
        <Brain className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
        QuizMaster
      </h1>
      <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
        Test your general knowledge across science, history, art, and more. Get
        instant feedback after every answer.
      </p>

      <ul className="mt-8 grid w-full max-w-sm gap-3 text-left">
        <li className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3">
          <ListChecks className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-sm">{totalQuestions} multiple-choice questions</span>
        </li>
        <li className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-sm">Instant feedback with explanations</span>
        </li>
        <li className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3">
          <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-sm">No time limit — go at your own pace</span>
        </li>
      </ul>

      <button
        onClick={onStart}
        className="mt-8 w-full max-w-sm rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-[1.02] active:scale-[0.99]"
      >
        Start Quiz
      </button>
    </div>
  );
}
