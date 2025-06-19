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
  hovered: {
    type: Boolean,
    default: false
  },
  color: {
    type: String,
    default: 'red'
  }
});

const left = computed(() => {
  const mul = props.hovered ? 800 : 320;
  return `${props.x / 800 * mul}px`;
})

const top = computed(() => {
  const mul = props.hovered ? 600 : 240;
  return `${props.y / 600 * mul}px`;
})

</script>

<template>
  <div class="absolute rounded-full drop-shadow-lg pointer-events-none z-20"
       :style="`top: ${top}; left: ${left}; width: ${hovered ? '16px' : '12px'}; height: ${hovered ? '16px' : '12px'}; transform: translate(-50%, -50%); background-color: ${color}`"></div>
</template>