import { fileURLToPath, URL } from "node:url";
import Uni from "@uni-helper/plugin-uni";

import Components from "@uni-helper/vite-plugin-uni-components";
import { WotResolver } from "@uni-helper/vite-plugin-uni-components/resolvers";

import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [
    Components({
      resolvers: [WotResolver()],
    }),
    Uni(),
    UnoCSS(),
  ],
});
