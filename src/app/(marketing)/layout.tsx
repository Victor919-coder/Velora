import Link from "next/link";
import { Logo } from "@/components/logo";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="aurora-bg" aria-hidden />
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <nav className="flex items-center gap-1 text-sm">
            <Link className="rounded-full px-3 py-2 text-muted-foreground hover:text-foreground" href="/about">
              About
            </Link>
            <Link className="rounded-full px-3 py-2 text-muted-foreground hover:text-foreground" href="/safety">
              Safety
            </Link>
            <Link className="rounded-full px-3 py-2 text-muted-foreground hover:text-foreground" href="/login">
              Log in
            </Link>
            <Link
              className="ml-1 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground shadow-soft transition hover:opacity-90"
              href="/signup"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 py-8">
        <div className="container flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Velora. Dating, considered.</p>
          <div className="flex gap-4">
            <Link className="hover:text-foreground" href="/about">About</Link>
            <Link className="hover:text-foreground" href="/safety">Safety</Link>
            <Link className="hover:text-foreground" href="/terms">Terms</Link>
            <Link className="hover:text-foreground" href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}