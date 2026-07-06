/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F5F1",
        paperDim: "#EBEDE5",
        ink: "#16261F",
        brass: "#C9A227",
        brassDark: "#A9861C",
        moss: "#3F6D53",
        rust: "#B5533C",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22,38,31,0.04), 0 8px 24px -12px rgba(22,38,31,0.12)",
        lift: "0 2px 8px rgba(22,38,31,0.06), 0 16px 32px -16px rgba(22,38,31,0.18)",
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        highlightFlash: {
          '0%': { backgroundColor: 'rgba(201,162,39,0.22)' },
          '100%': { backgroundColor: 'rgba(201,162,39,0)' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        checkPop: {
          '0%': { opacity: '0', transform: 'scale(0.6) rotate(-8deg)' },
          '60%': { opacity: '1', transform: 'scale(1.08) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fadeIn 0.4s ease-out both',
        'pop-in': 'popIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
        'highlight-flash': 'highlightFlash 1.4s ease-out forwards',
        'spin-slow': 'spin 0.8s linear infinite',
        'check-pop': 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
      },
    },
  },
  plugins: [],
}
