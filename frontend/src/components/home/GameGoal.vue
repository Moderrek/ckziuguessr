<script setup>
import GamepadIcon from "@/icons/GamepadIcon.vue";
</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-2">Cel gry</h2>
  <p class="text-gray-700">Twoim zadaniem jest odgadnięcie, w jakim miejscu w CKZiU zostało zrobione zdjęcie.</p>
  <p class="text-gray-700">Masz 5 prób. Im bliżej zaznaczysz, tym więcej punktów zdobywasz!</p>
  <p class="text-gray-700">Nie potrzebujesz konta - <strong>kliknij i graj!</strong></p>
  <RouterLink to="/gra"
              class="inline-block mt-4 px-6 py-3 bg-blue-500 text-white font-medium shadow-md hover:shadow-xl rounded-full hover:bg-blue-600 transition">
    <div class="flex items-center justify-between gap-2">
      <GamepadIcon class="h-6 w-6"/>
      Rozpocznij grę
    </div>
  </RouterLink>
</template>