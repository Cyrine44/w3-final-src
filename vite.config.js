import { defineConfig } from "vite";

export default defineConfig({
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
