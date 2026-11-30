"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { profileSchema } from "@velora/shared";
import {
  GENDERS,
  INTENTS,
  INTENT_LABELS,
  ORIENTATIONS,
  type Profile,
} from "@velora/shared";

const PROMPT_IDEAS = [
  "A perfect Sunday",
  "We'll get along if",
  "My most irrational fear",
  "The way to my heart is",
];

export function ProfileEditor({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [form, setForm] = React.useState(profile);
  const [error, setError] = React.useState<string | null>(null);
  const [saved, setSaved] = React.useState(false);
  const [pending, setPending] = React.useState(false);

  function patch(update: Partial<Profile>) {
    setForm((prev) => ({ ...prev, ...update }));
    setSaved(false);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const parsed = profileSchema.safeParse({
      displayName: form.displayName,
      gender: form.gender,
      orientation: form.orientation,
      pronouns: form.pronouns,
      bio: form.bio,
      intent: form.intent,
      background: form.background,
      openToInterracial: form.openToInterracial,
      interests: form.interests,
      prompts: form.prompts,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }
    setPending(true);
    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    setPending(false);
    if (!response.ok) {
      setError("Could not save your profile");
      return;
    }
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar name={form.displayName || "You"} src={form.photos[0]} size="lg" />
        <div>
          <p className="font-display text-xl font-semibold">{form.displayName || "Your name"}</p>
          <div className="mt-1 flex gap-2">
            <Badge variant="secondary">Age {form.age}</Badge>
            {form.verified ? <Badge variant="success">Verified</Badge> : null}
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="grid gap-4 p-5 sm:grid-cols-2">
          <div>
            <label htmlFor="displayName" className="mb-1 block text-sm font-medium">
              Display name
            </label>
            <Input
              id="displayName"
              value={form.displayName}
              onChange={(e) => patch({ displayName: e.target.value })}
              maxLength={40}
            />
          </div>
          <div>
            <label htmlFor="pronouns" className="mb-1 block text-sm font-medium">
              Pronouns
            </label>
            <Input
              id="pronouns"
              value={form.pronouns}
              onChange={(e) => patch({ pronouns: e.target.value })}
              maxLength={30}
            />
          </div>
          <div>
            <label htmlFor="gender" className="mb-1 block text-sm font-medium">
              Gender
            </label>
            <select
              id="gender"
              value={form.gender}
              onChange={(e) => patch({ gender: e.target.value as Profile["gender"] })}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="orientation" className="mb-1 block text-sm font-medium">
              Orientation
            </label>
            <select
              id="orientation"
              value={form.orientation}
              onChange={(e) => patch({ orientation: e.target.value as Profile["orientation"] })}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              {ORIENTATIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="intent" className="mb-1 block text-sm font-medium">
              Intent
            </label>
            <select
              id="intent"
              value={form.intent}
              onChange={(e) => patch({ intent: e.target.value as Profile["intent"] })}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              {INTENTS.map((i) => (
                <option key={i} value={i}>
                  {INTENT_LABELS[i]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="background" className="mb-1 block text-sm font-medium">
              Background (optional)
            </label>
            <Input
              id="background"
              value={form.background ?? ""}
              onChange={(e) => patch({ background: e.target.value || null })}
              maxLength={40}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bio" className="mb-1 block text-sm font-medium">
              Bio
            </label>
            <textarea
              id="bio"
              value={form.bio}
              onChange={(e) => patch({ bio: e.target.value })}
              maxLength={500}
              rows={3}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={form.openToInterracial}
              onChange={(e) => patch({ openToInterracial: e.target.checked })}
              className="h-4 w-4"
            />
            I&apos;m open to connecting across every racial and ethnic background
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="font-display text-lg font-semibold">Prompts</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Specific answers get better openers.
          </p>
          <div className="mt-4 space-y-3">
            {form.prompts.map((prompt, index) => (
              <div key={`${prompt.prompt}-${index}`} className="rounded-md border p-3">
                <div className="flex items-center justify-between gap-2">
                  <select
                    aria-label="Prompt"
                    value={prompt.prompt}
                    onChange={(e) => {
                      const next = [...form.prompts];
                      const current = next[index];
                      if (current) next[index] = { ...current, prompt: e.target.value };
                      patch({ prompts: next });
                    }}
                    className="h-9 rounded-md border bg-background px-2 text-sm"
                  >
                    {PROMPT_IDEAS.map((idea) => (
                      <option key={idea} value={idea}>
                        {idea}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove prompt"
                    onClick={() =>
                      patch({ prompts: form.prompts.filter((_, i) => i !== index) })
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <textarea
                  aria-label="Answer"
                  value={prompt.answer}
                  onChange={(e) => {
                    const next = [...form.prompts];
                    const current = next[index];
                    if (current) next[index] = { ...current, answer: e.target.value };
                    patch({ prompts: next });
                  }}
                  maxLength={300}
                  rows={2}
                  className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm"
                />
              </div>
            ))}
            {form.prompts.length < 3 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  patch({
                    prompts: [
                      ...form.prompts,
                      { prompt: PROMPT_IDEAS[form.prompts.length] ?? PROMPT_IDEAS[0]!, answer: "" },
                    ],
                  })
                }
              >
                <Plus className="h-4 w-4" /> Add prompt
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {saved ? (
        <p role="status" className="text-sm text-primary">
          Profile saved.
        </p>
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </Button>
    </form>
  );
}