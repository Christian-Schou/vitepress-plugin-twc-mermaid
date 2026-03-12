import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "vitepress-plugin-twc-mermaid/Mermaid.vue": path.join(
        __dirname,
        "../dist/Mermaid.vue"
      ),
      "vitepress-plugin-twc-mermaid/DragMermaid.vue": path.join(
        __dirname,
        "../dist/DragMermaid.vue"
      ),      "vitepress-plugin-twc-mermaid/MermaidPreview.vue": path.join(
        __dirname,
        "../dist/MermaidPreview.vue"
      ),    },
  },
  server: {
    fs: {
      allow: ["../../"],
    },
  },
});
