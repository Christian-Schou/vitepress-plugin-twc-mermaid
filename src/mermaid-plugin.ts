import { Plugin } from "vite";
import type { MermaidConfig } from "mermaid";

// Additional configuration for plugin itself. Separate model, not to risk name conflicts with future MermaidConfig options
export interface MermaidPluginConfig {
  class?: string;
  zoom?: boolean;
}

const DEFAULT_OPTIONS: MermaidConfig = {
  securityLevel: "loose",
  startOnLoad: false,
};

export function MermaidPlugin(
  inlineOptions?: Partial<MermaidConfig>
): Plugin {
  const options = {
    ...DEFAULT_OPTIONS,
    ...inlineOptions,
  };

  const virtualModuleId = "virtual:mermaid-config";
  const resolvedVirtualModuleId = "\0" + virtualModuleId;

  return {
    name: "vite-plugin-mermaid",
    enforce: "post",

    async resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },
    async load(id) {
      if (id === resolvedVirtualModuleId) {
        return `export default ${JSON.stringify(options)};`;
      }
    },
  };
}
