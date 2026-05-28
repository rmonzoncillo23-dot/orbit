import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#06080d",
        graphite: "#10141f",
        line: "rgba(255,255,255,0.12)",
        neon: "#39ff88",
        acid: "#c8ff3d",
        cyan: "#51e6ff",
      },
      boxShadow: {
        glow: "0 0 44px rgba(57,255,136,0.22)",
        card: "0 24px 80px rgba(0,0,0,0.34)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 10%, rgba(57,255,136,0.18), transparent 28%), radial-gradient(circle at 78% 4%, rgba(81,230,255,0.12), transparent 24%), linear-gradient(180deg, #06080d 0%, #0b0f18 52%, #06080d 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.62" },
          "50%": { opacity: "1" },
        },
        feedIn: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "16%, 82%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
        feedIn: "feedIn 3.2s ease-in-out both",
        shimmer: "shimmer 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
