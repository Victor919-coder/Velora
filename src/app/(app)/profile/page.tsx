"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { profileSchema } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";

const GENDERS = ["woman", "man", "nonbinary", "self_describe"] as const;
const INTERESTED = ["women", "men", "everyone"] as const;

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    bio: "",
    city: "",
    gender: "" as "" | (typeof GENDERS)[number],
    interestedIn: "" as "" | (typeof INTERESTED)[number],
    minAge: "18",
    maxAge: "40",
    interests: "",
  });

  useEffect(() => {
    let active = true;
    (async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("profiles")
        .select("bio, city, gender, interested_in, min_age, max_age, interests")
        .eq("id", user.id)
        .maybeSingle();
      if (!active || !data) return;
      const interests = (data.interests as string[] | null | undefined) ?? [];
      setForm({
        bio: (data.bio as string | undefined) ?? "",
        city: (data.city as string | undefined) ?? "",
        gender: (data.gender as (typeof GENDERS)[number] | undefined) ?? "",
        interestedIn: (data.interested_in as (typeof INTERESTED)[number] | undefined) ?? "",
        minAge: String(data.min_age ?? 18),
        maxAge: String(data.max_age ?? 40),
        interests: interests.join(", "),
      });
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaved(false);
    const parsed = profileSchema.safeParse({
      bio: form.bio || undefined,
      city: form.city || undefined,
      gender: form.gender || undefined,
      interestedIn: form.interestedIn || undefined,
      minAge: Number(form.minAge),
      maxAge: Number(form.maxAge),
      interests: form.interests
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setSaving(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      setError("You must be signed in.");
      return;
    }
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        bio: parsed.data.bio ?? null,
        city: parsed.data.city ?? null,
        gender: parsed.data.gender ?? null,
        interested_in: parsed.data.interestedIn ?? null,
        min_age: parsed.data.minAge ?? 18,
        max_age: parsed.data.maxAge ?? 40,
        interests: parsed.data.interests ?? [],
      })
      .eq("id", user.id);
    setSaving(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSaved(true);
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading your profile…</p>;
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Your profile</h1>
      <form onSubmit={onSubmit} className="surface-card flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bio" className="text-sm font-medium">
            Bio
          </label>
          <Textarea
            id="bio"
            value={form.bio}
            maxLength={500}
            onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="city" className="text-sm font-medium">
              City
            </label>
            <Input
              id="city"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="gender" className="text-sm font-medium">
              Gender
            </label>
            <select
              id="gender"
              value={form.gender}
              onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value as typeof form.gender }))}
              className="h-11 rounded-2xl border border-input bg-card px-4 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Prefer not to say</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="interestedIn" className="text-sm font-medium">
              Interested in
            </label>
            <select
              id="interestedIn"
              value={form.interestedIn}
              onChange={(e) =>
                setForm((f) => ({ ...f, interestedIn: e.target.value as typeof form.interestedIn }))
              }
              className="h-11 rounded-2xl border border-input bg-card px-4 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Everyone</option>
              {INTERESTED.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="minAge" className="text-sm font-medium">
                Min age
              </label>
              <Input
                id="minAge"
                type="number"
                min={18}
                max={99}
                value={form.minAge}
                onChange={(e) => setForm((f) => ({ ...f, minAge: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="maxAge" className="text-sm font-medium">
                Max age
              </label>
              <Input
                id="maxAge"
                type="number"
                min={18}
                max={99}
                value={form.maxAge}
                onChange={(e) => setForm((f) => ({ ...f, maxAge: e.target.value }))}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="interests" className="text-sm font-medium">
            Interests (comma separated)
          </label>
          <Input
            id="interests"
            value={form.interests}
            onChange={(e) => setForm((f) => ({ ...f, interests: e.target.value }))}
          />
          <div className="mt-1 flex flex-wrap gap-2">
            {form.interests
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
              .map((s) => (
                <Chip key={s} size="sm">
                  {s}
                </Chip>
              ))}
          </div>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {saved && <p className="text-sm text-primary">Profile saved.</p>}
        <Button type="submit" disabled={saving} className="w-fit">
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}