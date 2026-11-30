import { NextResponse } from "next/server";
import { saveAnswer } from "@/lib/data";
import type { Answer } from "@velora/shared";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as { answers?: Answer[] } | null;
  if (!payload || !Array.isArray(payload.answers)) {
    return NextResponse.json({ error: "Invalid answers" }, { status: 422 });
  }
  for (const answer of payload.answers.slice(0, 50)) {
    await saveAnswer(answer);
  }
  return NextResponse.json({ ok: true });
}