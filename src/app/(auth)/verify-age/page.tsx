"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ageVerificationSchema } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function VerifyAgePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const parsed = ageVerificationSchema.safeParse({ birthDate: form.get("birthDate") });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid date");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      setError("You must be signed in to continue.");
      return;
    }
    const birth = new Date(parsed.data.birthDate);
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;

    const { error: upsertError } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: (user.user_metadata?.display_name as string | undefined) ?? "Someone",
      age,
    });
    setLoading(false);
    if (upsertError) {
      setError(upsertError.message);
      return;
    }
    router.push("/discover");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Verify your age</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Velora is strictly for adults 18 and over. Confirm your date of birth to continue.
      </p>
      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="birthDate" className="text-sm font-medium">
            Date of birth
          </label>
          <Input id="birthDate" name="birthDate" type="date" required />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? "Verifying…" : "Verify and continue"}
        </Button>
      </form>
    </div>
  );
}