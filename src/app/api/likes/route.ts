import { NextResponse } from "next/server";
import { likeUser } from "@/lib/data";
import { rateLimit } from "@/lib/safety";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`like:${ip}`, 120, 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Slow down a moment" }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { toUserId?: string } | null;
  if (!body?.toUserId) {
    return NextResponse.json({ error: "Missing target" }, { status: 422 });
  }

  try {
    const result = await likeUser(body.toUserId);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not register like" },
      { status: 400 },
    );
  }
}