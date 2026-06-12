/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fffdf8",
          100: "#faf6ee",
          200: "#f3ecdd",
          300: "#e9dfc9",
        },
        ink: {
          DEFAULT: "#16211f",
          soft: "#46554f",
          mute: "#6b7a74",
        },
        brand: {
          50: "#ecf8f6",
          100: "#d2efeb",
          200: "#a8dfd8",
          300: "#75c7bd",
          400: "#43a89c",
          500: "#298a80",
          600: "#1e6f67",
          700: "#0d5c55",
          800: "#114a45",
          900: "#123d39",
          950: "#072522",
        },
        gold: {
          50: "#fdf8eb",
          100: "#faedc8",
          200: "#f5d48d",
          300: "#efbf5a",
          400: "#e9a83a",
          500: "#d98f24",
          600: "#bc6f1d",
          700: "#9c521b",
        },
        berry: {
          500: "#c2335d",
          600: "#a6204a",
        },
      },
      fontFamily: {
        display: ["Lexend", "system-ui", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 40px -12px rgba(13, 92, 85, 0.16)",
        lift: "0 24px 60px -20px rgba(13, 92, 85, 0.28)",
        glow: "0 10px 30px -8px rgba(233, 168, 58, 0.45)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-rotate": {
          "0%, 100%": { transform: "translateY(0) rotate(-6deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.06)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-slow": "marquee 55s linear infinite",
        float: "float 5s ease-in-out infinite",
        "float-rotate": "float-rotate 6s ease-in-out infinite",
        shimmer: "shimmer 2.6s linear infinite",
        "pulse-soft": "pulse-soft 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
