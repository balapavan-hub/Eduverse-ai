import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: "#00D9C4", dark: "#00A896", light: "#4FFFEF" },
        gold: { DEFAULT: "#FFD700", dark: "#FFA500", light: "#FFE44D" },
        navy: { DEFAULT: "#080B14", card: "#0D1117", border: "#1a2332" },
        neon: { purple: "#a78bfa", pink: "#f472b6" },
      },
      fontFamily: {
        sans: ["Inter", "Outfit", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "teal-gold": "linear-gradient(135deg, #00D9C4, #FFD700)",
        "dark-radial": "radial-gradient(ellipse at 50% 50%, #0D1117, #080B14)",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        holographic: "holographic 4s ease infinite",
        "coin-spin": "coin-spin 3s linear infinite",
        "slide-up": "slide-up 0.6s ease forwards",
        "fade-in": "fade-in 0.5s ease forwards",
        flame: "streak-flame 1.5s ease-in-out infinite",
      },
      boxShadow: {
        "neon-teal": "0 0 20px rgba(0,217,196,0.5), 0 0 40px rgba(0,217,196,0.2)",
        "neon-gold": "0 0 20px rgba(255,215,0,0.5), 0 0 40px rgba(255,215,0,0.2)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      borderRadius: { xl2: "1.25rem", "2xl": "1.5rem", "3xl": "2rem" },
    },
  },
  plugins: [],
};

export default config;
