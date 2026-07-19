"use client";

import { Check, X } from "lucide-react";
import type { Question } from "@/lib/questions";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelect,
  onNext,
  isLast,
}: {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  onNext: () => void;
  isLast: boolean;
}) {
  const answered = selectedIndex !== null;
  const progress = (questionNumber / totalQuestions) * 100;

  function optionClasses(index: number) {
    const base =
      "flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors";
    if (!answered) {
      return `${base} border-border bg-card hover:border-primary hover:bg-muted/60`;
    }
    if (index === question.correctIndex) {
      return `${base} border-success bg-success/10 text-foreground`;
    }
    if (index === selectedIndex) {
      return `${base} border-danger bg-danger/10 text-foreground`;
    }
    return `${base} border-border bg-card opacity-60`;
  }

  return (
    <div className="animate-pop-in">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-primary">{question.category}</span>
          <span className="text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={questionNumber}
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="text-balance text-xl font-semibold leading-snug sm:text-2xl">
        {question.question}
      </h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correctIndex;
          const isSelectedWrong = answered && index === selectedIndex && !isCorrect;
          return (
            <button
              key={index}
              onClick={() => onSelect(index)}
              disabled={answered}
              className={optionClasses(index)}
              aria-label={`Option ${LETTERS[index]}: ${option}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-sm font-semibold">
                {LETTERS[index]}
              </span>
              <span className="flex-1 leading-relaxed">{option}</span>
              {answered && isCorrect && (
                <Check className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />
              )}
              {isSelectedWrong && (
                <X className="h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="animate-pop-in mt-5 rounded-xl border border-border bg-muted/50 px-4 py-3.5">
          <p className="text-sm leading-relaxed">
            <span className="font-semibold">
              {selectedIndex === question.correctIndex ? "Correct! " : "Not quite. "}
            </span>
            {question.explanation}
          </p>
        </div>
      )}

      <button
        onClick={onNext}
        disabled={!answered}
        className="mt-6 w-full rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform enabled:hover:scale-[1.01] enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
      >
        {isLast ? "See Results" : "Next Question"}
      </button>
    </div>
  );
}
