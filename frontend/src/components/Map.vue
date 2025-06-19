<script setup>
import CkziuPlan from "@/assets/plan.png";
import {ref} from "vue";

const props = defineProps({
  canMark: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['selected']);

const marker = ref({
  x: 0,
  y: 0
})

function handle(e) {
  if (!props.canMark) return;
  const img = e.srcElement;

  const imgWidth = img.clientWidth;
  const imgHeight = img.clientHeight;

  const clickedX = e.offsetX;
  const clickedY = e.offsetY;

  const x = (clickedX / imgWidth) * 800;
  const y = (clickedY / imgHeight) * 600;

  marker.value = {
    x: x, y: y
  };

  emit('selected', {
    x: Math.round(x),
    y: Math.round(y)
  });
}
</script>

<template>
  <img ref="mapImage" :src="CkziuPlan" class="w-full h-full select-none z-0 drop-shadow-xl" draggable="false" @click="handle"
       alt="plan szkoly"/>
</template>

<style scoped>

</style>