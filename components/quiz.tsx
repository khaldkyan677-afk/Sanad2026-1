"use client";

import { useState } from "react";
import { questions } from "@/lib/questions";
import { QuizStart } from "@/components/quiz-start";
import { QuizQuestion } from "@/components/quiz-question";
import { QuizResults } from "@/components/quiz-results";

type Stage = "start" | "playing" | "results";

export function Quiz() {
  const [stage, setStage] = useState<Stage>("start");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null),
  );

  function start() {
    setAnswers(Array(questions.length).fill(null));
    setCurrent(0);
    setStage("playing");
  }

  function select(index: number) {
    if (answers[current] !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = index;
      return next;
    });
  }

  function next() {
    if (current + 1 >= questions.length) {
      setStage("results");
    } else {
      setCurrent((c) => c + 1);
    }
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
      {stage === "start" && (
        <QuizStart totalQuestions={questions.length} onStart={start} />
      )}
      {stage === "playing" && (
        <QuizQuestion
          question={questions[current]}
          questionNumber={current + 1}
          totalQuestions={questions.length}
          selectedIndex={answers[current]}
          onSelect={select}
          onNext={next}
          isLast={current + 1 === questions.length}
        />
      )}
      {stage === "results" && (
        <QuizResults questions={questions} answers={answers} onRestart={start} />
      )}
    </div>
  );
}
