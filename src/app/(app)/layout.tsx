import Link from "next/link";
import { redirect } from "next/navigation";
import { Crown } from "lucide-react";
import { getCurrentUser } from "@/lib/data";
import { AppNav } from "@/components/app-nav";
import { Avatar } from "@/components/ui/avatar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
          <Link href="/discover" className="font-display text-xl font-bold tracking-tight">
            Velora
          </Link>
          <div className="flex items-center gap-3">
            {user.premium ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                <Crown className="h-3.5 w-3.5" /> Premium
              </span>
            ) : null}
            <Link href="/profile" aria-label="Your profile">
              <Avatar name={user.displayName} size="sm" />
            </Link>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-5xl px-4 pb-24 pt-6 md:flex md:gap-8 md:pb-10">
        <aside className="hidden md:block">
          <AppNav />
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <div className="md:hidden">
        <AppNav />
      </div>
    </div>
  );
}