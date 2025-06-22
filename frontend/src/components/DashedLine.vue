<script setup>
import {computed} from "vue";

const props = defineProps({
  x1: {
    type: Number,
    required: true
  },
  y1: {
    type: Number,
    required: true
  },
  x2: {
    type: Number,
    required: true
  },
  y2: {
    type: Number,
    required: true
  },
  mapWidth: {
    type: Number,
    required: true
  },
  mapHeight: {
    type: Number,
    required: true
  }
});

const left = computed(() => {
  return `${props.x1 / 800 * props.mapWidth}px`;
})

const top = computed(() => {
  return `${props.y1 / 600 * props.mapHeight}px`;
})

const style = computed(() => {
  const x1 = props.x1 / 800 * props.mapWidth;
  const y1 = props.y1 / 600 * props.mapHeight;
  const x2 = props.x2 / 800 * props.mapWidth;
  const y2 = props.y2 / 600 * props.mapHeight;

  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  return {
    width: `${length}px`,
    transform: `translate(${x1}px, ${y1}px) rotate(${angle}deg)`,
    top: 0,
    left: 0,
  };
})

</script>

<template>
  <div class="absolute border-dashed border-slate-950 border-2 origin-left z-10" :style="style"></div>
</template>