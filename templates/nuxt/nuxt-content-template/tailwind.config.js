import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./content/**/*.md",
    "./app/**/*.{vue,js,ts}",
    "./nuxt.config.{js,ts}",
    "./i18n/locales/**/*.json",
  ],
  theme: {
    extend: {},
  },
  plugins: [typography],
  darkMode: "class",
};
