import { defineConfig } from "vitepress";
import { withMermaid } from "../../src";

import { version } from "../../package.json";

export default withMermaid(
  defineConfig({
    // mermaidPlugin: {
    //   class: "mermaid my-class", // set additional css classes for parent container 
    // },
    lang: "en-US",
    title: "VitePress Plugin Mermaid",
    description: "Mermaid support for vitepress",
    base: "/vitepress-plugin-twc-mermaid/",
    lastUpdated: true,

    themeConfig: {
      nav: nav(),

      sidebar: {
        "/guide/": sidebarGuide(),
      },

      socialLinks: [
        {
          icon: "github",
          link: "https://github.com/Christian-Schou/vitepress-plugin-twc-mermaid",
        },
      ],

      footer: {
        message: "Released under the MIT License.",
        copyright: "Copyright © 2026-present Christian Schou Køster",
      },
    },
  })
);

function nav() {
  return [
    { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
    { text: version, link: "" },
  ];
}

function sidebarGuide() {
  return [
    {
      text: "Introduction",
      collapsible: true,
      items: [
        { text: "Getting Started", link: "/guide/getting-started" },
        { text: "More Examples", link: "/guide/more-examples" },
        { text: "Styled Examples", link: "/guide/styles" },
      ],
    },
  ];
}
