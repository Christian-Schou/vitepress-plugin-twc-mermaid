import { ref, computed } from "vue";

export function useDragZoom() {
  const zoomLevel = ref(1);
  const position = ref({ x: 0, y: 0 });
  const isDragging = ref(false);
  const dragStart = ref({ x: 0, y: 0 });

  const contentStyle = computed(() => ({
    transform: `scale(${zoomLevel.value}) translate(${position.value.x}px, ${position.value.y}px)`,
    transformOrigin: "center center",
    cursor: isDragging.value ? "grabbing" : "grab",
  }));

  const zoomIn = () => {
    zoomLevel.value = Math.min(zoomLevel.value + 0.1, 3);
  };

  const zoomOut = () => {
    zoomLevel.value = Math.max(zoomLevel.value - 0.1, 0.5);
  };

  const resetZoom = () => {
    zoomLevel.value = 1;
    position.value = { x: 0, y: 0 };
  };

  const onDrag = (event: MouseEvent) => {
    if (!isDragging.value) return;
    position.value = {
      x: event.clientX - dragStart.value.x,
      y: event.clientY - dragStart.value.y,
    };
  };

  const stopDrag = () => {
    isDragging.value = false;
    document.removeEventListener("mousemove", onDrag);
    document.removeEventListener("mouseup", stopDrag);
  };

  const startDrag = (event: MouseEvent) => {
    isDragging.value = true;
    dragStart.value = {
      x: event.clientX - position.value.x,
      y: event.clientY - position.value.y,
    };
    document.addEventListener("mousemove", onDrag);
    document.addEventListener("mouseup", stopDrag);
  };

  const handleWheel = (event: WheelEvent) => {
    event.preventDefault();
    if (event.deltaY < 0) {
      zoomLevel.value = Math.min(zoomLevel.value + 0.1, 3);
    } else {
      zoomLevel.value = Math.max(zoomLevel.value - 0.1, 0.5);
    }
  };

  const attach = (el: HTMLElement) => {
    el.addEventListener("mousedown", startDrag);
    el.addEventListener("wheel", handleWheel, { passive: false });
  };

  const detach = (el: HTMLElement) => {
    el.removeEventListener("mousedown", startDrag);
    el.removeEventListener("wheel", handleWheel);
    stopDrag();
  };

  return {
    zoomLevel,
    position,
    isDragging,
    contentStyle,
    zoomIn,
    zoomOut,
    resetZoom,
    startDrag,
    handleWheel,
    attach,
    detach,
  };
}
