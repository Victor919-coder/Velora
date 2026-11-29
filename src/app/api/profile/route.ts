import { NextResponse } from "next/server";
import { updateProfile } from "@/lib/data";
import { profileSchema } from "@/lib/validation";

export async function PUT(request: Request) {
  const parsed = profileSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile" },
      { status: 422 },
    );
  }
  try {
    const profile = await updateProfile(parsed.data);
    return NextResponse.json(profile);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save profile" },
      { status: 400 },
    );
  }
}