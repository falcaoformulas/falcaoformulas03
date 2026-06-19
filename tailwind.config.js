/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        falcao: {
          dark:      "#050D1F",
          navy:      "#0B1A3E",
          blue:      "#0057FF",
          vivid:     "#1A6FFF",
          light:     "#BAD8F7",
          purple:    "#7C3AED",
          purpleLight:"#A855F7",
          ice:       "#F0F7FF",
          glow:      "#3B82F6",
        },
      },
      fontFamily: {
        inter:  ["Inter", "sans-serif"],
        dm:     ["DM Sans", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse at 60% 0%, #0057FF22 0%, transparent 60%), radial-gradient(ellipse at 10% 80%, #7C3AED22 0%, transparent 60%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
        "button-gradient":
          "linear-gradient(90deg, #0057FF 0%, #7C3AED 100%)",
        "section-glow":
          "radial-gradient(ellipse at 50% 50%, #0057FF15 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-blue":   "0 0 40px rgba(0,87,255,0.35)",
        "glow-purple": "0 0 40px rgba(124,58,237,0.35)",
        "glow-card":   "0 0 30px rgba(0,87,255,0.15)",
        "glass":       "0 8px 32px rgba(0,0,0,0.3)",
      },
      animation: {
        "float":        "float 6s ease-in-out infinite",
        "glow-pulse":   "glowPulse 3s ease-in-out infinite",
        "shimmer":      "shimmer 2.5s linear infinite",
        "fade-up":      "fadeUp 0.7s ease forwards",
        "fade-in":      "fadeIn 0.6s ease forwards",
        "slide-right":  "slideRight 0.6s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-18px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%":      { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};