<!--
  GameStartModal.vue
  
  Modal displayed when starting a new game
  Shows game instructions and rules
  
  Props:
  - isLoading: Boolean - shows loading state
  
  Events:
  - start-game: emitted when player clicks start button
-->

<script setup>
import GamepadIcon from '@/icons/GamepadIcon.vue'

defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['start-game'])
</script>

<template>
  <div class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-blue-100 text-gray-800 animate-fade-in">
    <!-- Title -->
    <h2 class="text-3xl text-blue-600 font-bold text-center">
      Witaj w CKZiU Guessr!
    </h2>

    <!-- Game Description -->
    <p class="text-center text-gray-600">
      Twoim zadaniem jest zgadnąć, gdzie na terenie szkoły zostało zrobione zdjęcie. Masz 5 rund – jedno zdjęcie w każdej.
      Im bliżej trafisz, tym więcej punktów!
    </p>

    <!-- How to Play Section -->
    <div class="bg-gray-100 rounded-xl p-4 space-y-3">
      <h3 class="font-semibold text-lg">
        Jak grać? Krok po kroku:
      </h3>

      <div class="space-y-2 text-sm">
        <p>
          👁️ <strong>Krok 1:</strong> Obejrzyj zdjęcie, które pojawi się na górze ekranu.
        </p>
        <p>
          🖱️ <strong>Krok 2:</strong> Najedź myszką na mapę – powiększy się, żebyś mógł <strong>kliknąć</strong> precyzyjnie.
        </p>
        <p>
          📍 <strong>Krok 3:</strong> Kliknij miejsce na mapie, gdzie Twoim zdaniem wykonano zdjęcie.
        </p>
        <p>
          ✅ <strong>Krok 4:</strong> Po kliknięciu pojawi się
          <span class="text-green-600 font-semibold">przycisk „Zatwierdź lokalizację"</span>.
          Kliknij go!
        </p>
        <p>
          ⏱️ <strong>Krok 5:</strong> Masz 30 sekund na każdą rundę. Po czasie odpowiedź zostanie zablokowana.
        </p>
      </div>
    </div>

    <!-- Game Goal Section -->
    <div class="bg-blue-50 rounded-xl p-4 text-sm text-gray-700">
      <p>
        🎯 Celem gry jest zdobycie jak największej liczby punktów. Po 5 rundach zobaczysz swój wynik
        i możesz wpisać nick do rankingu!
      </p>
    </div>

    <!-- Start Button -->
    <div class="text-center flex items-center justify-center">
      <button
        id="startGame"
        :disabled="isLoading"
        @click="$emit('start-game')"
        class="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center gap-2"
      >
        <GamepadIcon class="size-6" />
        Rozpocznij grę
      </button>
    </div>
  </div>
</template>
