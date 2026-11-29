import { NextResponse } from "next/server";
import { createCheckoutUrl } from "@/lib/billing";

export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  const url = await createCheckoutUrl(origin);
  if (!url) {
    return NextResponse.json({ url: null, configured: false });
  }
  return NextResponse.json({ url });
}