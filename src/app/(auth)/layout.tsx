import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link href="/" className="font-display text-2xl font-bold tracking-tight">
            Velora
          </Link>
        </div>
        <div className="rounded-lg border bg-card p-6 shadow-surface sm:p-8">{children}</div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          18+ only. By continuing you agree to our{" "}
          <Link href="/terms" className="underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline">
            Privacy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}