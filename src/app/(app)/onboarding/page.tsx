import type { Metadata } from "next";
import { getAnswers, getQuestions } from "@/lib/data";
import { OnboardingFlow } from "@/components/onboarding-flow";

export const metadata: Metadata = { title: "Onboarding" };

export default async function OnboardingPage() {
  const [questions, answers] = await Promise.all([getQuestions(), getAnswers()]);
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-bold">A few questions</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        These power your compatibility score. Answer at least three — weight what matters.
      </p>
      <div className="mt-6">
        <OnboardingFlow questions={questions} initialAnswers={answers} />
      </div>
    </div>
  );
}