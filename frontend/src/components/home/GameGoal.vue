<script setup>
import GamepadIcon from "@/icons/GamepadIcon.vue";
import StartGameButton from "@/components/StartGameButton.vue";
</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-2">Cel gry</h2>
  <p class="text-gray-700">Twoim zadaniem jest odgadnięcie, w jakim miejscu w CKZiU zostało zrobione zdjęcie.</p>
  <p class="text-gray-700">Masz 5 prób. Im bliżej zaznaczysz, tym więcej punktów zdobywasz!</p>
  <p class="text-gray-700">Nie potrzebujesz konta - <strong>kliknij i graj!</strong></p>
  <StartGameButton/>
</template>