<script setup>
import {computed} from "vue";

const props = defineProps({
  x: {
    type: Number,
    required: true
  },
  y: {
    type: Number,
    required: true
  },
  size: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'red'
  },
  mapWidth: {
    type: Number,
    default: 320
  },
  mapHeight: {
    type: Number,
    default: 240
  }
});

const left = computed(() => {
  return `${props.x / 800 * props.mapWidth}px`;
});

const top = computed(() => {
  return `${props.y / 600 * props.mapHeight}px`;
});
</script>

<template>
  <div class="absolute rounded-full drop-shadow-lg pointer-events-none z-20"
       :style="`top: ${top}; left: ${left}; width: ${props.size}; height: ${props.size}; transform: translate(-50%, -50%); background-color: ${color}`"></div>
</template>