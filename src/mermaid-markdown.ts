import type { MermaidPluginConfig } from "./mermaid-plugin";

// Parse key="value" pairs from the fence info string (everything after the language identifier).
const parseFenceMeta = (meta: string): Record<string, string> => {
  const result: Record<string, string> = {};
  const re = /([\w-]+)=(?:"([^"]*)"|'([^']*)'|(\S+))/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(meta)) !== null) {
    result[match[1]] = match[2] ?? match[3] ?? match[4];
  }
  return result;
};

export const MermaidMarkdown = (md, pluginOptions?: MermaidPluginConfig) => {
  // Inject <script setup> imports once per page when any mermaid/mmd fence is present.
  // VitePress's sfcBlocks mechanism merges html_block tokens that contain
  // <script setup> into the compiled page SFC automatically.
  md.core.ruler.push("mermaid_script_setup", (state) => {
    const hasMermaid = state.tokens.some(
      (t) => t.type === "fence" && t.info.trim().split(/\s+/)[0] === "mermaid"
    );
    const hasMmd = state.tokens.some(
      (t) => t.type === "fence" && t.info.trim() === "mmd"
    );
    if (!hasMermaid && !hasMmd) return;

    const imports: string[] = [];
    if (hasMermaid) {
      imports.push("import Mermaid from 'vitepress-plugin-twc-mermaid/Mermaid.vue';");
      imports.push("import DragMermaid from 'vitepress-plugin-twc-mermaid/DragMermaid.vue';");
    }
    if (hasMmd) {
      imports.push("import MermaidPreview from 'vitepress-plugin-twc-mermaid/MermaidPreview.vue';");
    }

    const scriptToken = new state.Token("html_block", "", 0);
    scriptToken.content = `<script setup>\n${imports.join("\n")}\n<\/script>`;
    state.tokens.unshift(scriptToken);
  });

  const fence = md.renderer.rules.fence.bind(md.renderer.rules);

  md.renderer.rules.fence = (tokens, index, options, env, slf) => {
    const token = tokens[index];
    const lang = token.info.trim().split(/\s+/)[0];
    const rawMeta = token.info.trim().slice(lang.length).trim();

    if (lang === "mermaid") {
      try {
        const key = index;
        const cssClass = pluginOptions?.class || "mermaid";
        const meta = parseFenceMeta(rawMeta);
        // zoom is a display prop, not a mermaid render config
        const zoomProp =
          meta.zoom !== undefined
            ? meta.zoom === "true"
            : (pluginOptions?.zoom ?? false);
        delete meta.zoom;
        const diagramConfig = encodeURIComponent(JSON.stringify(meta));
        return `<Suspense><template #default><Mermaid id="mermaid-${key}" class="${cssClass}" graph="${encodeURIComponent(token.content)}" diagramConfig="${diagramConfig}" :zoom="${zoomProp}"></Mermaid>
</template><template #fallback>Loading...</template>
</Suspense>`;
      } catch (err) {
        return `<pre>${err}</pre>`;
      }
    }

    if (lang === "mmd") {
      try {
        const key = index;
        const cssClass = pluginOptions?.class || "mermaid";
        return `<MermaidPreview id="mermaid-preview-${key}" class="${cssClass}" graph="${encodeURIComponent(token.content)}"></MermaidPreview>`;
      } catch (err) {
        return `<pre>${err}</pre>`;
      }
    }

    return fence(tokens, index, options, env, slf);
  };
};
