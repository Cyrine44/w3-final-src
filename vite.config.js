import { defineConfig } from "vite";
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  base: "./",
  devtools: {
    apply: "serve",
  },
  build: {
    rolldownOptions: {
      input: {
        index: "./index.html",
        jeu: "./jeu.html",
        contact: "./contact.html",
      },
    },
  },
});
