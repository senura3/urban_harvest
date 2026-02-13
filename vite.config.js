import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        products: resolve(__dirname, "products.html"),
        signup: resolve(__dirname, "signup.html"),
        community: resolve(__dirname, "community.html"),
        about: resolve(__dirname, "about.html"),
      },
    },
  },
});
