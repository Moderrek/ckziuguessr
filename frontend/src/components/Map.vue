<script setup>
import CkziuPlan from "@/assets/plan.png";
import {nextTick, onMounted, ref} from "vue";

const props = defineProps({
  canMark: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['selected', 'mapSize']);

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

const mapImage = ref(null);
const mapWidth = ref(0);
const mapHeight = ref(0);

function updateMapSize() {
  if (!mapImage.value) return;
  const rect = mapImage.value.getBoundingClientRect();
  mapWidth.value = rect.width;
  mapHeight.value = rect.height;

  emit('mapSize', {
    width: mapWidth.value,
    height: mapHeight.value
  });
}

onMounted(() => {
  nextTick(() => {
    updateMapSize();
    window.addEventListener('resize', updateMapSize);
  })
});

</script>

<template>
  <img ref="mapImage" :src="CkziuPlan" class="block w-full h-auto max-w-full select-none z-0 drop-shadow-xl object-contain"
       draggable="false" @click="handle"
       alt="plan szkoły" loading="lazy"/>
</template>

<style scoped>

</style>