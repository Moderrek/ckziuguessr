<script setup>
import GamepadIcon from "@/icons/GamepadIcon.vue";
</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-2">O grze</h2>
  <p class="text-gray-700 leading-relaxed"> CKZIU Guessr to gra inspirowana <a href="https://geoguessr.com/"
                                                                               class="underline">GeoGuessr</a>, w
    której Twoim zadaniem jest
    odgadnąć, gdzie na terenie naszej szkoły zostało wykonane zdjęcie. Zdobądź jak najwięcej punktów w pięciu
    rundach!</p>
  <RouterLink to="/gra"
              class="inline-block mt-4 px-6 py-3 bg-blue-500 text-white font-medium shadow-md hover:shadow-xl rounded-full hover:bg-blue-600 transition">
    <div class="flex items-center justify-between gap-2">
      <GamepadIcon class="h-6 w-6"/>
      Rozpocznij grę
    </div>
  </RouterLink>
</template>