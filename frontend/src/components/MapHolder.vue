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
  <!-- Desktop Version -->
  <div class="hidden md:block absolute right-5 top-5 p-2 bg-indigo-700/40 hover:bg-indigo-700 transition-all rounded-lg select-none z-30">
    <div 
      class="relative bg-[#00000011]" 
      :style="{ height: isHovered ? '600px' : '240px', width: isHovered ? '800px' : '320px'}" 
      @mouseenter="setHovered(true)" 
      @mouseleave="setHovered(false)"
    >
      <slot/>
    </div>
  </div>

  <!-- Mobile Version -->
  <div class="block md:hidden absolute inset-0 p-2 z-10">
    <div class="relative w-full h-full bg-[#00000011] rounded-lg">
      <slot/>
    </div>
  </div>
</template>

<style scoped>
.transition-duration-300 {
  transition-duration: 300ms;
}
</style>