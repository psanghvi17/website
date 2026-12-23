import type { Config } from "tailwindcss"

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: token("ground"),
        surface: token("surface"),
        line: token("line"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        hero: token("hero"),
        "hero-title": token("hero-title"),
        sky: token("sky"),
        road: token("road"),
        board: token("board"),
        // Panel backgrounds: bright by day, deep by night. Text on them is always ink.
        sun: token("sun"),
        rose: token("rose"),
        leaf: token("leaf"),
        lilac: token("lilac"),
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
