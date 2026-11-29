import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/hooks/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          soft: "hsl(var(--primary-soft))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        rose: "hsl(var(--rose))",
        coral: "hsl(var(--coral))",
        champagne: "hsl(var(--champagne))",
        verified: "hsl(var(--verified))",
        whatsapp: "hsl(var(--whatsapp))",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 6px)",
        sm: "calc(var(--radius) - 10px)",
        "2xl": "var(--radius)",
        "3xl": "var(--radius)",
      },
      boxShadow: {
        surface:
          "0 10px 30px -10px hsl(var(--primary) / 0.25), 0 2px 6px hsl(0 0% 0% / 0.06)",
        soft: "0 1px 2px hsl(0 0% 0% / 0.04), 0 8px 30px hsl(var(--primary) / 0.08)",
        lift: "0 2px 6px hsl(0 0% 0% / 0.06), 0 24px 60px hsl(var(--primary) / 0.18)",
        glow: "0 12px 40px hsl(var(--primary) / 0.35)",
      },
      backgroundImage: {
        "gradient-app": "linear-gradient(180deg, #FFF5F8 0%, #FFFFFF 60%)",
        "gradient-primary": "linear-gradient(135deg, #FF2D6F 0%, #FF6B9A 100%)",
        "gradient-scrim":
          "linear-gradient(to top, hsl(0 0% 0% / 0.65), transparent 55%)",
        "glow-rose":
          "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.12), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
        "float-icon": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "float-phone": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.22,1,.36,1) both",
        "float-icon": "float-icon 4s ease-in-out infinite",
        "float-phone": "float-phone 7s ease-in-out infinite",
        "float-phone-slow": "float-phone 8.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;