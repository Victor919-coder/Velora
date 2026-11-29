import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "../../styles/tokens.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Velora — Dating, considered",
    template: "%s · Velora",
  },
  description:
    "Velora is a considered dating experience for people who want something real — thoughtful matching, genuine conversations, and safety by design.",
  applicationName: "Velora",
  keywords: ["dating", "relationships", "matchmaking", "Velora"],
};

// Applies the persisted (or system) theme before first paint to avoid a flash.
const themeScript = `(function(){try{var k='velora-theme';var p=localStorage.getItem(k);var d=['midnight-orchid','aurora'];var t=(p&&p!=='system')?p:(window.matchMedia('(prefers-color-scheme: dark)').matches?'midnight-orchid':'rose-glow');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=d.indexOf(t)>=0?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${fraunces.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}