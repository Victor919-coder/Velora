"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Flag, Ban, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reportSchema } from "@velora/shared";

const CATEGORIES = [
  "harassment",
  "hate",
  "sexual-content",
  "scam",
  "impersonation",
  "minor-safety",
  "other",
] as const;

interface SafetyMenuProps {
  subjectId: string;
  subjectName: string;
}

export function SafetyMenu({ subjectId, subjectName }: SafetyMenuProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"report" | "block" | null>(null);
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("harassment");
  const [evidence, setEvidence] = React.useState("");
  const [status, setStatus] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  React.useEffect(() => {
    if (!mode) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMode(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mode]);

  async function submit() {
    setPending(true);
    setStatus(null);
    const body =
      mode === "report"
        ? { action: "report", subjectId, category, evidence: evidence || undefined }
        : { action: "block", subjectId };
    if (mode === "report") {
      const parsed = reportSchema.safeParse({
        subjectId,
        category,
        evidence: evidence || undefined,
      });
      if (!parsed.success) {
        setPending(false);
        setStatus(parsed.error.issues[0]?.message ?? "Check the report");
        return;
      }
    }
    const response = await fetch("/api/safety", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setPending(false);
    if (!response.ok) {
      setStatus("Could not submit. Try again.");
      return;
    }
    setMode(null);
    setEvidence("");
    if (mode === "block") {
      router.push("/discover");
      router.refresh();
      return;
    }
    setStatus("Report sent. Thank you.");
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((value) => !value)}
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent"
      >
        More
      </button>

      {menuOpen ? (
        <div
          role="menu"
          className="absolute right-0 z-40 mt-1 w-44 rounded-md border bg-popover p-1 shadow-surface"
        >
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setMode("report");
              setMenuOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-accent"
          >
            <Flag className="h-4 w-4" /> Report
          </button>
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setMode("block");
              setMenuOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-accent"
          >
            <Ban className="h-4 w-4" /> Block
          </button>
        </div>
      ) : null}

      {mode ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="safety-dialog-title"
            className="w-full max-w-sm rounded-lg bg-card p-6 shadow-surface"
          >
            <div className="flex items-start justify-between">
              <h2 id="safety-dialog-title" className="font-display text-lg font-semibold">
                {mode === "report" ? `Report ${subjectName}` : `Block ${subjectName}`}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close"
                onClick={() => setMode(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {mode === "report" ? (
              <div className="mt-4 space-y-3">
                <div>
                  <label htmlFor="report-category" className="mb-1 block text-sm font-medium">
                    Category
                  </label>
                  <select
                    id="report-category"
                    value={category}
                    onChange={(event) =>
                      setCategory(event.target.value as (typeof CATEGORIES)[number])
                    }
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    {CATEGORIES.map((option) => (
                      <option key={option} value={option}>
                        {option.replace("-", " ")}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="report-evidence" className="mb-1 block text-sm font-medium">
                    Details (optional)
                  </label>
                  <textarea
                    id="report-evidence"
                    value={evidence}
                    onChange={(event) => setEvidence(event.target.value)}
                    maxLength={1000}
                    rows={3}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                They will disappear from discovery and will not be able to message you.
              </p>
            )}

            {status ? (
              <p role="status" className="mt-3 text-sm text-primary">
                {status}
              </p>
            ) : null}

            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setMode(null)}>
                Cancel
              </Button>
              <Button variant={mode === "block" ? "destructive" : "default"} onClick={submit} disabled={pending}>
                {pending ? "Sending…" : mode === "report" ? "Send report" : "Block"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}