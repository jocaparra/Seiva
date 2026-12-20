import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  // as classes "dark:" não valem dentro dos painéis com degradê, que ficam sempre claros
  darkMode: ["variant", "&:is(.dark *):not(:is([class*=fundo-] *))"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // cores da Seiva (valores do claro e do escuro em src/index.css)
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        brand: "rgb(var(--c-brand) / <alpha-value>)",
        action: "rgb(var(--c-action) / <alpha-value>)",
        actionDark: "rgb(var(--c-action-dark) / <alpha-value>)",
        soft: "rgb(var(--c-soft) / <alpha-value>)",
        mute: "rgb(var(--c-mute) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        deep: "#0F2A2E",
        // nomes usados pelo shadcn/ui; os valores (as mesmas cores) ficam em src/index.css
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        halo: { "0%": { transform: "scale(1)", opacity: "0.5" }, "80%, 100%": { transform: "scale(1.5)", opacity: "0" } },
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        halo: "halo 1.2s ease-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
};
