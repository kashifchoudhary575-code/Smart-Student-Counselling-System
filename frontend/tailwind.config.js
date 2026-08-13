/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0B1220",
          900: "#111C34",
          800: "#1B2A4A",
          700: "#25355C",
        },
        gold: {
          400: "#F0C36A",
          500: "#E3A857",
          600: "#C98A34",
        },
        teal: {
          500: "#2F7A6E",
          600: "#246058",
        },
        cream: "#F7F5F0",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow": "radial-gradient(circle at 20% 20%, rgba(227,168,87,0.15), transparent 40%), radial-gradient(circle at 80% 60%, rgba(47,122,110,0.18), transparent 45%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
