import type { Metadata } from "next";

export const metadata: Metadata = { title: "Verify your age" };

export default function VerifyAgePage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Verify your age</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Velora is strictly for adults 18 and over. You&apos;ll be asked to confirm your date of
        birth before your profile goes live.
      </p>
    </div>
  );
}