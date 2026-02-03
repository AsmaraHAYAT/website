import type { Config } from "tailwindcss"

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111827",   // baad mein video ke colors se replace
        accent: "#2563EB",
      },
    },
  },
  plugins: [],
} satisfies Config
