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
  hovered: {
    type: Boolean,
    default: false
  }
});

const left = computed(() => {
  const mul = props.hovered ? 800 : 320;
  return `${props.x1 / 800 * mul}px`;
})

const top = computed(() => {
  const mul = props.hovered ? 600 : 240;
  return `${props.y1 / 600 * mul}px`;
})

const style = computed(() => {
  const mulX = props.hovered ? 800 : 320;
  const mulY = props.hovered ? 600 : 240;

  const x1 = props.x1 / 800 * mulX;
  const y1 = props.y1 / 600 * mulY;
  const x2 = props.x2 / 800 * mulX;
  const y2 = props.y2 / 600 * mulY;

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