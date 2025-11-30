export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        primary: "#2563EB",
        secondary: "#64748B",
        dark: "#0F172A",
        darker: "#020617",
        danger: "#EF4444",
        success: "#10B981",
        safe: "#10B981",
        warning: "#F59E0B",
        background: "#F8FAFC",
      },
      animation: {
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        shine: "shine 1.5s infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        blob: "blob 7s infinite",
        marquee: "marquee 25s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        shine: {
          "0%": { left: "-100%" },
          "100%": { left: "200%" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-6deg)" },
          "50%": { transform: "translateY(-20px) rotate(-6deg)" },
        },
      },
    },
  },
  plugins: [],
};
