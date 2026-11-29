import { NextResponse } from "next/server";
import { updatePreferences } from "@/lib/data";
import { preferencesSchema } from "@/lib/validation";

export async function PUT(request: Request) {
  const parsed = preferencesSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid filters" },
      { status: 422 },
    );
  }
  const preferences = await updatePreferences(parsed.data);
  return NextResponse.json(preferences);
}