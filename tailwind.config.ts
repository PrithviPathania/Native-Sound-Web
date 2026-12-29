import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "375px",
      },
      colors: {
        /* Stitch Editorial Monochrome Tokens */
        "on-primary": "#000000",
        "on-accent": "#000000",
        surface: "#000000",
        "on-surface": "#FFFFFF",
        "surface-container": "#121212",
        "on-surface-container": "#FFFFFF",
        "surface-container-high": "#161616",
        "on-surface-container-high": "#FFFFFF",
        "surface-screen": "#0D0D0D",
        "on-surface-screen": "#FFFFFF",
        "surface-inverted": "#FFFFFF",
        "on-surface-inverted": "#000000",
        "on-surface-variant": "#8E8E93",
        "on-surface-inverted-variant": "#525252",
        outline: "#262626",
        "outline-variant": "#404040",

        /* shadcn/ui Monochrome Semantic Tokens */
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        none: "0px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        device: "36px",
        screen: "28px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "80px",
        rail: "56px",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        headline: ["var(--font-playfair)", "Georgia", "serif"],
        title: ["var(--font-inter)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        label: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "72px",
          { lineHeight: "76px", letterSpacing: "-1.5px", fontWeight: "500" },
        ],
        "display-xl-mobile": [
          "32px",
          { lineHeight: "36px", letterSpacing: "-0.75px", fontWeight: "500" },
        ],
        "display-lg": [
          "56px",
          { lineHeight: "62px", letterSpacing: "-1px", fontWeight: "500" },
        ],
        "display-lg-mobile": [
          "30px",
          { lineHeight: "34px", letterSpacing: "-0.5px", fontWeight: "500" },
        ],
        "headline-lg": [
          "40px",
          { lineHeight: "46px", letterSpacing: "-0.5px", fontWeight: "500" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "500" },
        ],
        "headline-md": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "500" },
        ],
        "title-md": [
          "18px",
          { lineHeight: "24px", letterSpacing: "-0.1px", fontWeight: "600" },
        ],
        "body-lg": [
          "16px",
          { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "14px",
          { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "label-sm": [
          "11px",
          { lineHeight: "16px", letterSpacing: "1.5px", fontWeight: "600" },
        ],
        "mono-sm": [
          "12px",
          { lineHeight: "18px", letterSpacing: "0.4px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "invert-hover": "180ms",
        "parallax-float": "450ms",
        "stage-glide": "600ms",
      },
      transitionTimingFunction: {
        "invert-hover": "cubic-bezier(0.2, 0, 0, 1)",
        "parallax-float": "cubic-bezier(0.16, 1, 0.3, 1)",
        "stage-glide": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
