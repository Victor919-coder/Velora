"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Answer, Question } from "@velora/shared";

interface OnboardingFlowProps {
  questions: Question[];
  initialAnswers: Answer[];
}

const WEIGHTS: { value: number; label: string }[] = [
  { value: 1, label: "Nice to have" },
  { value: 2, label: "Important" },
  { value: 3, label: "Must-have" },
];

export function OnboardingFlow({ questions, initialAnswers }: OnboardingFlowProps) {
  const router = useRouter();
  const [answers, setAnswers] = React.useState<Record<string, Answer>>(() => {
    const map: Record<string, Answer> = {};
    for (const answer of initialAnswers) map[answer.questionId] = answer;
    return map;
  });
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function update(questionId: string, patch: Partial<Answer>) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        answer: prev[questionId]?.answer ?? "",
        weight: prev[questionId]?.weight ?? 2,
        ...patch,
      },
    }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const payload = Object.values(answers).filter((a) => a.answer.trim().length > 0);
    if (payload.length < 3) {
      setError("Answer at least 3 questions to improve your matches.");
      return;
    }
    setPending(true);
    const response = await fetch("/api/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    setPending(false);
    if (!response.ok) {
      setError("Could not save your answers");
      return;
    }
    router.push("/discover");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {questions.map((question) => {
        const current = answers[question.id];
        return (
          <Card key={question.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    {question.category}
                  </p>
                  <p className="font-medium">{question.text}</p>
                </div>
                <select
                  aria-label={`Importance for: ${question.text}`}
                  value={current?.weight ?? 2}
                  onChange={(e) => update(question.id, { weight: Number(e.target.value) })}
                  className="h-9 shrink-0 rounded-md border bg-background px-2 text-sm"
                >
                  {WEIGHTS.map((w) => (
                    <option key={w.value} value={w.value}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                className="mt-3"
                aria-label={`Your answer: ${question.text}`}
                value={current?.answer ?? ""}
                onChange={(e) => update(question.id, { answer: e.target.value })}
                maxLength={200}
                placeholder="Your answer"
              />
            </CardContent>
          </Card>
        );
      })}

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending}>
        <Check className="h-4 w-4" /> {pending ? "Saving…" : "Save & start discovering"}
      </Button>
    </form>
  );
}