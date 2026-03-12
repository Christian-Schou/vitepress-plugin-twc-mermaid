<template>
  <div class="mermaid-preview-wrapper">
    <div class="mermaid-preview-tabs">
      <button
        class="mermaid-preview-tab"
        :class="{ active: activeTab === 'preview' }"
        @click="activeTab = 'preview'"
      >Preview</button>
      <button
        class="mermaid-preview-tab"
        :class="{ active: activeTab === 'source' }"
        @click="activeTab = 'source'"
      >Source</button>
    </div>
    <div class="mermaid-preview-content">
      <pre v-if="activeTab === 'source'" class="mermaid-preview-source"><code>{{ decodedGraph }}</code></pre>
      <Suspense v-else>
        <template #default>
          <Mermaid :id="props.id" :class="props.class" :graph="props.graph" />
        </template>
        <template #fallback>Loading...</template>
      </Suspense>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import Mermaid from "./Mermaid.vue";

const props = defineProps({
  graph: {
    type: String,
    required: true,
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
});

const activeTab = ref("preview");
const decodedGraph = computed(() => decodeURIComponent(props.graph));
</script>

<style scoped>
.mermaid-preview-wrapper {
  border: 1px solid var(--vp-code-block-divider-color, var(--vp-c-divider));
  border-radius: 8px;
  overflow: hidden;
  margin: 16px 0;
}
.mermaid-preview-tabs {
  display: flex;
  border-bottom: 1px solid var(--vp-code-block-divider-color, var(--vp-c-divider));
  background: var(--vp-code-block-bg);
}
.mermaid-preview-tab {
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
}
.mermaid-preview-tab:hover {
  color: var(--vp-c-text-1);
}
.mermaid-preview-tab.active {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
}
.mermaid-preview-content {
  padding: 16px;
  background: var(--vp-c-bg);
}
.mermaid-preview-source {
  margin: 0;
  padding: 16px;
  background: var(--vp-code-block-bg);
  border-radius: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  line-height: 1.6;
  overflow-x: auto;
  white-space: pre;
}
.mermaid-preview-source code {
  color: var(--vp-code-color);
}
</style>
