import { NextResponse } from "next/server";
import { sendMessage } from "@/lib/data";
import { messageSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/safety";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`message:${ip}`, 60, 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Slow down a moment" }, { status: 429 });
  }

  const payload = (await request.json().catch(() => null)) as
    | { matchId?: unknown; body?: unknown }
    | null;
  if (!payload || typeof payload.matchId !== "string") {
    return NextResponse.json({ error: "Missing match" }, { status: 422 });
  }

  const parsed = messageSchema.safeParse({ body: payload.body });
  if (!parsed.success) {
    return NextResponse.json({ error: "Message is empty" }, { status: 422 });
  }

  const message = await sendMessage(payload.matchId, parsed.data.body);
  return NextResponse.json(message);
}