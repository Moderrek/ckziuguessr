<script setup>
import {ref} from "vue";

const isHovered = ref(false);

const emit = defineEmits(['hovered']);

function setHovered(value) {
  isHovered.value = value;
  emit('hovered', value);
}

</script>

<template>
  <div class="absolute right-5 top-5 p-2 bg-indigo-700/40 hover:bg-indigo-700 transition-all transition-duration-300 rounded-lg select-none">
    <div class="relative bg-[#00000011]" :style="{ height: isHovered ? '600px' : '240px'}" @mouseenter="setHovered(true)" @mouseleave="setHovered(false)">
      <slot/>
    </div>
  </div>
</template>

<style scoped>
.transition-duration-300 {
  transition-duration: 300ms;
}
</style>