<template>
  <div class="mermaid-container" :class="props.class" :data-mermaid-id="props.id +'-clone'" ref="diagramContent">
    <div v-html="svg" class="mermaid-drag-content" :style="contentStyle"></div>
    <div class="mermaid-actions">
      <button class="mermaid-action-btn" @click="downloadSvg" title="Download as SVG">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg>
      </button>
      <button class="mermaid-action-btn" @click="downloadPng" title="Download as PNG">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M8.5 13.5l2.5 3l3.5-4.5l4.5 6H5m16 1V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/></svg>
      </button>
      <button class="mermaid-action-btn" @click="editInLive" title="Edit in Mermaid Live">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M14 3v2h3.59l-9.83 9.83l1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2z"/></svg>
      </button>
      <button class="mermaid-action-btn" @click="destroyFullscreen" title="Exit fullscreen">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M3 21v-5h2v3h3v2zm13 0v-2h3v-3h2v5zM3 8V3h5v2H5v3zm16 0V5h-3V3h5v5z"/></svg>
      </button>
    </div>
    <div class="mermaid-zoom-controls">
      <button @click="zoomIn" title="Zoom in">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M8.5 10.5h-1q-.425 0-.712-.288T6.5 9.5t.288-.712T7.5 8.5h1v-1q0-.425.288-.712T9.5 6.5t.713.288t.287.712v1h1q.425 0 .713.288t.287.712t-.288.713t-.712.287h-1v1q0 .425-.288.713T9.5 12.5t-.712-.288T8.5 11.5zm1 5.5q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l5.6 5.6q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg>
      </button>
      <button @click="zoomOut" title="Zoom out">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14M7 10.5v-2h5v2z"/></svg>
      </button>
      <button @click="resetZoom" title="Reset zoom">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m3.9 21.5l-1.4-1.4L5.6 17H3v-2h6v6H7v-2.6zm16.2 0L17 18.4V21h-2v-6h6v2h-2.6l3.1 3.1zM3 9V7h2.6L2.5 3.9l1.4-1.4L7 5.6V3h2v6zm12 0V3h2v2.6l3.1-3.1l1.4 1.4L18.4 7H21v2z"/></svg>
      </button>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import { useDragZoom } from "./composables/useDragZoom";

  const props = defineProps({
    svg: {
      type: String,
      required: true,
      default: null
    },
    id: {
      type: String,
      required: true,
    },
    class: {
      type: String,
      required: false,
      default: "mermaid",
    },
    graph: {
      type: String,
      required: false,
      default: "",
    },
  });

  const emits = defineEmits('exitFullScreen');
  const diagramContent = ref(null);
  const { contentStyle, zoomIn, zoomOut, resetZoom, attach, detach } = useDragZoom();

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      destroyFullscreen();
    }
  };

  const getCleanSvg = () => {
    if (!props.svg) return "";
    return props.svg.replace(/<span style="display: none">[^<]*<\/span>/g, "").trim();
  };

  const downloadSvg = () => {
    const content = getCleanSvg();
    if (!content) return;
    const blob = new Blob([content], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${props.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPng = () => {
    const content = getCleanSvg();
    if (!content) return;
    const svgBlob = new Blob([content], { type: "image/svg+xml" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${props.id}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  };

  const editInLive = async () => {
    if (!props.graph) return;
    const code = decodeURIComponent(props.graph);
    const state = { code, mermaid: JSON.stringify({ theme: "default" }) };
    const json = JSON.stringify(state);
    const stream = new CompressionStream("deflate-raw");
    const writer = stream.writable.getWriter();
    writer.write(new TextEncoder().encode(json));
    writer.close();
    const bytes = await new Response(stream.readable).arrayBuffer();
    const base64 = btoa(String.fromCharCode(...new Uint8Array(bytes)));
    const safeBase64 = base64.replace(/\+/g, "-").replace(/\//g, "_");
    window.open(`https://mermaid.live/edit#pako:${safeBase64}`, "_blank");
  };

  const destroyFullscreen = () => {
    const container = document.querySelector(`.mermaid-container[data-mermaid-id="${props.id}-clone"]`);
    document.body.classList.remove('mermaid-fullscreen-mode');
    container.classList.remove('fullscreen');
    resetZoom();
    document.removeEventListener('keydown', handleKeyDown);
    if (diagramContent.value) {
      detach(diagramContent.value);
    }
    emits("exitFullScreen");
  };

  const initFullscreen = () => {
    const container = document.querySelector(`.mermaid-container[data-mermaid-id="${props.id}-clone"]`);
    document.body.classList.add('mermaid-fullscreen-mode');
    container.classList.add('fullscreen');
    resetZoom();
    document.addEventListener('keydown', handleKeyDown);
    if (diagramContent.value) {
      attach(diagramContent.value);
    }
  };

  onMounted(() => {
    initFullscreen();
  });
</script>
<style scoped>
.mermaid-container {
  position: fixed;
  width: 100%;
  z-index: 9999;
  left: 0;
}
.mermaid-drag-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mermaid-actions {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 4px;
  z-index: 10;
}
.mermaid-action-btn {
  background-color: var(--vp-code-copy-code-bg);
  border: 1px solid var(--vp-code-copy-code-border-color);
  color: var(--vp-code-copy-code-active-text);
  border-radius: 4px;
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mermaid-action-btn:hover {
  background-color: var(--vp-code-copy-code-hover-bg);
  border-color: var(--vp-code-copy-code-hover-border-color);
}
body.mermaid-fullscreen-mode {
  overflow: hidden;
}
.mermaid-container.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(255, 255, 255, 0.95);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
}
html.dark .mermaid-container.fullscreen {
  background-color: rgba(30, 30, 30, 0.95);
}
.mermaid-container.fullscreen .mermaid-content {
  max-width: 90%;
  max-height: 90%;
  overflow: visible;
  transition: transform 0.1s ease-out;
}
.mermaid-zoom-controls {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
  z-index: 10;
}
.mermaid-zoom-controls button {
  background-color: var(--vp-code-copy-code-bg);
  border: 1px solid var(--vp-code-copy-code-border-color);
  color: var(--vp-code-copy-code-active-text);
  border-radius: 4px;
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease-in-out;
}
.mermaid-zoom-controls button:hover {
  background-color: var(--vp-code-copy-code-hover-bg);
  border-color: var(--vp-code-copy-code-hover-border-color);
}
</style>