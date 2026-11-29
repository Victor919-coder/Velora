import { IS_DEMO } from "./demo-mode";

export interface Entitlement {
  tier: "free" | "premium" | "gold";
  status: "active" | "canceled" | "past_due";
  expiresAt: string | null;
}

export async function createCheckoutUrl(origin: string): Promise<string | null> {
  if (IS_DEMO) return null;
  const secret = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID;
  if (!secret || !priceId) return null;

  const params = new URLSearchParams({
    mode: "subscription",
    line_items: JSON.stringify([{ price: priceId, quantity: 1 }]),
    success_url: `${origin}/settings?billing=success`,
    cancel_url: `${origin}/settings?billing=canceled`,
  });
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": `checkout:v1:${origin}`,
    },
    body: params,
  });
  if (!response.ok) return null;
  const session = (await response.json()) as { url?: string };
  return session.url ?? null;
}

export function isBillingConfigured(): boolean {
  return !IS_DEMO && Boolean(process.env.STRIPE_SECRET_KEY);
}