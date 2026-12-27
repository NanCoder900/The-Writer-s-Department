import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
   plugins: [
      react(),
      VitePWA({
         registerType: "autoUpdate",
         includeAssets: ["favicon.ico", "apple-touch-icon.png", "icons/**"],
         manifest: {
            name: "The Writer's Department",
            short_name: "TWD",
            start_url: "/",
            display: "standalone",
            background_color: "#1d3431",
            theme_color: "#6fb1e4",
            orientation: "portrait",
            description:
               "A creative platform for sharing poems, stories, and journals.",
            icons: [
               {
                  src: "/icons/icon-192x192.png",
                  sizes: "192x192",
                  type: "image/png",
               },
               {
                  src: "/icons/icon-512x512.png",
                  sizes: "512x512",
                  type: "image/png",
               },
            ],
            screenshots: [
               {
                  src: "/screenshots/dashboard-wide.png",
                  sizes: "1280x720",
                  type: "image/png",
                  form_factor: "wide",
               },
               {
                  src: "/screenshots/viewpost-narrow.png",
                  sizes: "720x1280",
                  type: "image/png",
                  form_factor: "narrow",
               },
            ],
         },
      }),
   ],
});
