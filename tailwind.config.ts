import type { Config } from "tailwindcss";

const lx = (n: string) => `rgb(var(--lx-${n}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        body:    ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        bg: { DEFAULT: lx("bg"), subtle: lx("bg-subtle"), muted: lx("bg-muted"), hover: lx("bg-hover"), panel: lx("bg-panel") },
        fg: { DEFAULT: lx("fg"), 2: lx("fg-2"), 3: lx("fg-3"), 4: lx("fg-4") },
        line: { DEFAULT: lx("line"), strong: lx("line-strong") },
        alert: lx("alert"),
        s: { novi: lx("s-novi"), izdvojen: lx("s-izdvojen"), kontaktiran: lx("s-kontaktiran"), call: lx("s-call"), ponuda: lx("s-ponuda"), dobijen: lx("s-dobijen"), odbio: lx("s-odbio") },
        brand: {
          50:  "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563EB",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
      },
      backgroundImage: {
        "grid-pattern": `
          linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        "grid-md": "48px 48px",
      },
      boxShadow: {
        pop: "0 0 0 1px rgb(var(--lx-line) / 1), 0 8px 24px -6px rgb(0 0 0 / .16), 0 2px 6px -2px rgb(0 0 0 / .08)",
        card: "0 1px 2px rgb(0 0 0 / .04)",
      },
      keyframes: {
        in: { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "none" } },
        slide: { from: { transform: "translateX(24px)", opacity: "0" }, to: { transform: "none", opacity: "1" } },
        pop: { from: { opacity: "0", transform: "scale(.97) translateY(-2px)" }, to: { opacity: "1", transform: "none" } },
        swap: { from: { opacity: "0", transform: "translateX(10px)" }, to: { opacity: "1", transform: "none" } },
        up: { from: { opacity: "0", transform: "translateY(10px) scale(.98)" }, to: { opacity: "1", transform: "none" } },
        flash: { "0%": { backgroundColor: "rgb(var(--lx-s-kontaktiran) / .14)" }, "100%": { backgroundColor: "transparent" } },
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
        tick: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".35" } },
      },
      animation: {
        in: "in .16s ease-out both",
        slide: "slide .2s cubic-bezier(.2,.8,.2,1) both",
        pop: "pop .12s cubic-bezier(.2,.8,.2,1) both",
        swap: "swap .22s cubic-bezier(.2,.8,.2,1) both",
        up: "up .22s cubic-bezier(.2,.8,.2,1) both",
        flash: "flash 1.2s ease-out",
        fade: "fade .2s ease-out both",
        tick: "tick 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
