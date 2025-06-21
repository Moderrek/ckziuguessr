<script setup>
import Galeria1 from "@/assets/galeria1.webp";
import Galeria2 from "@/assets/galeria2.webp";
import Galeria3 from "@/assets/galeria3.webp";
</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-2">Galeria przykładowych zdjęć</h2>
  <p class="text-gray-700 leading-relaxed">Poniżej kilka zdjęć z różnych miejsc w naszej szkole:</p>
  <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
    <img :src="Galeria1" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
         alt="Zdjęcie 1" loading="lazy"/>
    <img :src="Galeria2" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
         alt="Zdjęcie 1" loading="lazy"/>
    <img :src="Galeria3" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
         alt="Zdjęcie 1" loading="lazy"/>
  </div>
</template>

<style scoped>

</style>