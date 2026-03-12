import { type UserConfig } from "vitepress";
import { MermaidMarkdown } from "./mermaid-markdown";
import { MermaidPlugin, MermaidPluginConfig } from "./mermaid-plugin";
import type { MermaidConfig } from "mermaid";

export { MermaidMarkdown } from "./mermaid-markdown";
export { MermaidPlugin } from "./mermaid-plugin";

export { UserConfig };

declare module "vitepress" {
  interface UserConfig {
    mermaid?: MermaidConfig;
    mermaidPlugin?: MermaidPluginConfig;
  }
}

export const withMermaid = (config: UserConfig) => {
  if (!config.markdown) config.markdown = {};
  const markdownConfigOriginal = config.markdown.config;
  config.markdown.config = async (md, ...rest) => {
    MermaidMarkdown(md, config.mermaidPlugin);
    if (markdownConfigOriginal) await markdownConfigOriginal(md, ...rest);
  };

  if (!config.vite) config.vite = {};
  if (!config.vite.plugins) config.vite.plugins = [];
  config.vite.plugins.push(MermaidPlugin(config.mermaid));
  if (!config.vite.optimizeDeps) config.vite.optimizeDeps = {};
  if (!config.vite.optimizeDeps.include) config.vite.optimizeDeps.include = [];

  // cytoscape is still shipped as UMD and needs explicit pre-bundling
  config.vite.optimizeDeps.include = [
    ...config.vite.optimizeDeps.include,
    "cytoscape-cose-bilkent",
    "cytoscape",
  ];

  if (!config.vite.resolve) config.vite.resolve = {};

  // cytoscape ships its UMD build by default; redirect to the ESM build
  const mermaidPluginAlias = {
    "cytoscape/dist/cytoscape.umd.js": "cytoscape/dist/cytoscape.esm.js",
  };

  if (!config.vite.resolve.alias)
    config.vite.resolve.alias = mermaidPluginAlias;
  else if (Array.isArray(config.vite.resolve.alias)) {
    config.vite.resolve.alias = [
      ...config.vite.resolve.alias,
      ...Object.entries(mermaidPluginAlias).map(([find, replacement]) => ({
        find,
        replacement,
      })),
    ];
  } else {
    config.vite.resolve.alias = {
      ...config.vite.resolve.alias,
      ...mermaidPluginAlias,
    };
  }

  return config;
};
