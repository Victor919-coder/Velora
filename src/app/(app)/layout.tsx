import { Logo } from "@/components/logo";
import { AppNav } from "@/components/app-nav";
import { BottomTabBar } from "@/components/bottom-tab-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[16rem_1fr]">
      <div className="aurora-bg" aria-hidden />
      <aside className="border-b border-border/60 bg-card/50 backdrop-blur md:border-b-0 md:border-r">
        <div className="container flex h-16 items-center justify-between md:h-auto md:flex-col md:items-start md:gap-6 md:py-6">
          <Logo />
          <AppNav />
        </div>
      </aside>
      <main className="container py-8 pb-28 md:pb-8">{children}</main>
      <BottomTabBar />
    </div>
  );
}