const GRADIENTS = [
  "linear-gradient(135deg,#2A0A3B,#FF4D8D)",
  "linear-gradient(135deg,#FF4D8D,#FF8A5B)",
  "linear-gradient(135deg,#FF8A5B,#F6E7D8)",
  "linear-gradient(135deg,#2A0A3B,#FF8A5B)",
  "linear-gradient(135deg,#FF4D8D,#2A0A3B)",
];

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join("") || "?";
}

/** Deterministic gradient fallback for a missing photo, derived from the name. */
export function fallbackGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[hash % GRADIENTS.length]!;
}