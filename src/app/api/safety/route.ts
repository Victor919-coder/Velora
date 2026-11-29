import { NextResponse } from "next/server";
import { blockUser, reportUser } from "@/lib/data";
import { reportSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/safety";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`safety:${ip}`, 30, 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Slow down a moment" }, { status: 429 });
  }

  const payload = (await request.json().catch(() => null)) as
    | { action?: unknown; subjectId?: unknown; category?: unknown; evidence?: unknown }
    | null;

  if (!payload || typeof payload.subjectId !== "string") {
    return NextResponse.json({ error: "Missing subject" }, { status: 422 });
  }

  if (payload.action === "block") {
    await blockUser(payload.subjectId);
    return NextResponse.json({ ok: true, blocked: true });
  }

  if (payload.action === "report") {
    const parsed = reportSchema.safeParse({
      subjectId: payload.subjectId,
      category: payload.category,
      evidence: typeof payload.evidence === "string" ? payload.evidence : undefined,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid report" },
        { status: 422 },
      );
    }
    await reportUser(parsed.data.subjectId, parsed.data.category, parsed.data.evidence);
    return NextResponse.json({ ok: true, reported: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 422 });
}