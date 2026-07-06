/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",
        tan: "#F0E9DC",
        cream: "#FAF6EE",
        gold: "#D4B98A",
        taupe: "#A89A8B",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 22px rgba(11,11,12,.08)",
        "soft-sm": "0 2px 10px rgba(11,11,12,.06)",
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
