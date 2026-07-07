/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // RGB-triplet CSS variables (defined in src/index.css) behind every
        // color token, so a wrapper class (`.theme-studio`) can swap the
        // whole palette without touching a single component. The
        // `<alpha-value>` placeholder is substituted by Tailwind at build
        // time, which is what keeps opacity modifiers like `text-ink/60`
        // working exactly as before.
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        tan: "rgb(var(--color-tan) / <alpha-value>)",
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)",
        taupe: "rgb(var(--color-taupe) / <alpha-value>)",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        // Also var-backed so Studio's dark-elevated cards get a stronger
        // shadow automatically (see .theme-studio in src/index.css).
        soft: "var(--shadow-soft)",
        "soft-sm": "var(--shadow-soft-sm)",
      },
      borderRadius: {
        card: "16px",
      },
      maxWidth: {
        app: "430px",
      },
    },
  },
  plugins: [],
};
