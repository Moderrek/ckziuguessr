<script setup>
import GamepadIcon from "@/icons/GamepadIcon.vue";
import StartGameButton from "@/components/StartGameButton.vue";
</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-2">O grze</h2>
  <p class="text-gray-700 leading-relaxed"> CKZIU Guessr to gra inspirowana <a href="https://geoguessr.com/"
                                                                               class="underline">GeoGuessr</a>, w
    której Twoim zadaniem jest
    odgadnąć, gdzie na terenie naszej szkoły zostało wykonane zdjęcie. Zdobądź jak najwięcej punktów w pięciu
    rundach!</p>
  <StartGameButton/>
</template>