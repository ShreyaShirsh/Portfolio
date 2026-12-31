/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["\"Luckiest Guy\"", "Inter", "Arial Black", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Theme colours come from CSS variables (see index.css), so light
        // and dark mode share every class.
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        line: "var(--line)",
        muted: "rgb(var(--muted) / <alpha-value>)",
      },
      fontSize: {
        "clamp-hero": "clamp(2.25rem, 5vw, 4.25rem)",
        "clamp-h1": "clamp(1.5rem, 2.75vw, 2.5rem)",
        "clamp-h2": "clamp(1.125rem, 1.9vw, 1.625rem)",
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
