/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#090b13",
        ink: "#0f172a",
        accent: "#ef4444",
        mist: "#cbd5e1"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.1), 0 16px 60px rgba(239,68,68,0.2)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 420ms ease-out both"
      }
    }
  },
  plugins: []
};
