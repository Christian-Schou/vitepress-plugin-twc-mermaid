---
mermaidTheme: base
---

# Getting Started

This section will help you add mermaid support for VitePress.

## Install

```bash
npm i vitepress-plugin-twc-mermaid mermaid -D
```

## Setup it up

Add wrapper

```js
// .vitepress/config.js
import { withMermaid } from "vitepress-plugin-twc-mermaid";

export default withMermaid({
    // your existing vitepress config...
    // optionally, you can pass MermaidConfig
    mermaid: {
      // refer https://mermaid.js.org/config/setup/modules/mermaidAPI.html#mermaidapi-configuration-defaults for options
    },
    // optionally set additional config for plugin itself with MermaidPluginConfig
    mermaidPlugin: {
      class: "mermaid my-class", // set additional css classes for parent container
      zoom: false,               // enable inline scroll-zoom + drag on all diagrams (default: false)
    },
});
```

## Basic usage — render a diagram

Use ` ```mermaid ` to render a diagram:

```mermaid
flowchart LR
  Start --> Stop
```

## Source + Preview — ` ```mmd `

Use ` ```mmd ` to get a tabbed **Source / Preview** view. Useful for documentation that shows both the code and the rendered result:

```mmd
flowchart LR
  Start --> Stop
```

## Per-diagram configuration

Override any [MermaidConfig](https://mermaid.js.org/config/setup/modules/mermaidAPI.html#mermaidapi-configuration-defaults) option directly in the fence info string:

````md
```mermaid theme="forest"
graph TD
  A --> B
```
````

Theme priority (highest wins): **dark mode** > **per-diagram** > **frontmatter `mermaidTheme`** > **global `mermaid` config**.

## Frontmatter theme

Set the theme for all diagrams on a page via frontmatter:

```yaml
---
mermaidTheme: forest
---
```

## Inline zoom

Enable scroll-to-zoom and drag-to-pan on a single diagram:

````md
```mermaid zoom="true"
graph TD
  A --> B --> C
```
````

Or globally for all diagrams in your config:

```js
mermaidPlugin: { zoom: true }
```

## Diagram actions (hover)

Every diagram has an action bar that appears on hover:

| Button | Action |
|---|---|
| ⊞ Zoom in/out/reset | Only shown when `zoom` is enabled |
| ↓ Download SVG | Save the diagram as a vector file |
| 🖼 Download PNG | Save the diagram as a raster image |
| ↗ Edit in Mermaid Live | Open the diagram in the online editor |
| ⛶ Fullscreen | Open in fullscreen with drag + zoom |
