import type { Metadata } from "next";
import { ShieldCheck, Flag, Ban, BadgeCheck, Lock } from "lucide-react";

export const metadata: Metadata = { title: "Safety" };

const items = [
  {
    icon: BadgeCheck,
    title: "Verification",
    body: "An optional photo-verified badge helps you know a profile belongs to a real person.",
  },
  {
    icon: Flag,
    title: "Report from anywhere",
    body: "One tap from any profile or conversation, with clear categories and a confirmation.",
  },
  {
    icon: Ban,
    title: "Block and unmatch",
    body: "Blocked accounts disappear from discovery and cannot message you.",
  },
  {
    icon: Lock,
    title: "Private by default",
    body: "Photo metadata is stripped on upload and private photos unlock only for matches.",
  },
];

export default function SafetyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">Safety at Velora</h1>
      <p className="mt-3 text-muted-foreground">
        Trust is the product. Every protection below is free, for everyone.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="rounded-lg border p-5">
            <item.icon className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-display text-lg font-semibold">{item.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-lg bg-secondary p-5 text-sm">
        <p className="flex items-center gap-2 font-medium">
          <ShieldCheck className="h-4 w-4 text-primary" /> In immediate danger?
        </p>
        <p className="mt-1 text-muted-foreground">
          Contact local emergency services. Velora is not an emergency service.
        </p>
      </div>
    </div>
  );
}