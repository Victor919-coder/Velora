"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signupSchema } from "@velora/shared";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);
  const [needsConfirmation, setNeedsConfirmation] = React.useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const parsed = signupSchema.safeParse({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      displayName: String(form.get("displayName") ?? ""),
      birthdate: String(form.get("birthdate") ?? ""),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }
    setPending(true);
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    setPending(false);
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "Could not create your account");
      return;
    }
    const body = (await response.json().catch(() => null)) as
      | { needsConfirmation?: boolean }
      | null;
    if (body?.needsConfirmation) {
      setNeedsConfirmation(true);
      return;
    }
    router.push("/onboarding");
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Free to join. 18+ only. Safety features always free.
      </p>
      {needsConfirmation ? (
        <div className="mt-6 rounded-lg border bg-card p-4">
          <p className="text-sm font-medium">Check your inbox</p>
          <p className="mt-1 text-sm text-muted-foreground">
            We sent a confirmation link. Open it to activate your account, then log in.
          </p>
          <Button className="mt-4 w-full" onClick={() => router.push("/login")}>
            Go to log in
          </Button>
        </div>
      ) : (
      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        <div>
          <label htmlFor="displayName" className="mb-1 block text-sm font-medium">
            Display name
          </label>
          <Input id="displayName" name="displayName" autoComplete="nickname" required />
        </div>
        <div>
          <label htmlFor="birthdate" className="mb-1 block text-sm font-medium">
            Date of birth
          </label>
          <Input id="birthdate" name="birthdate" type="date" autoComplete="bday" required />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={10}
            required
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Creating…" : "Create account"}
        </Button>
      </form>
      )}
      <p className="mt-4 text-sm text-muted-foreground">
        Already a member?{" "}
        <Link href="/login" className="font-medium text-primary underline">
          Log in
        </Link>
      </p>
    </div>
  );
}