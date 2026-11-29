import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Verify age" };

export default function VerifyAgePage() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight">18+ only</h1>
      <p className="mt-3 text-muted-foreground">
        Velora is strictly for adults aged 18 and over. We verify age at signup using your
        date of birth and may request additional verification for safety.
      </p>
      <div className="mt-6 rounded-lg border p-5 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Why we ask</p>
        <p className="mt-1">
          Age verification protects minors and keeps the community safe. It is never used for
          ranking or matching.
        </p>
      </div>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href="/signup">Continue to signup</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}