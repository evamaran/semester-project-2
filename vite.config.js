import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "/semester-project-2/",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        auth: resolve(__dirname, "auth/index.html"),
        listing: resolve(__dirname, "listing/index.html"),
        listingForm: resolve(__dirname, "listing/create/index.html"),
        profile: resolve(__dirname, "profile/index.html"),
        about: resolve(__dirname, "about/index.html"),
      },
    },
  },
});
