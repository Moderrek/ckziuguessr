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
import GameModalShell from '@/components/ui/GameModalShell.vue'
import GameActionButton from '@/components/ui/GameActionButton.vue'

defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['start-game'])
</script>

<template>
  <GameModalShell>
    <!-- Title -->
    <h2 class="text-xl md:text-3xl text-blue-600 font-bold text-center sticky top-0 bg-white py-2">
      Witaj w CKZiU Guessr!
    </h2>

    <!-- Game Description -->
    <p class="text-center text-gray-600 text-sm md:text-base">
      Twoim zadaniem jest zgadnąć, gdzie na terenie szkoły zostało zrobione zdjęcie. Masz 5 rund – jedno zdjęcie w każdej.
      Im bliżej trafisz, tym więcej punktów!
    </p>

    <!-- How to Play Section -->
    <div class="bg-gray-100 rounded-lg md:rounded-xl p-3 md:p-4 space-y-2 md:space-y-3">
      <h3 class="font-semibold text-base md:text-lg">
        Jak grać?
      </h3>

      <div class="space-y-1.5 text-xs md:text-sm">
        <p>
          👁️ <strong>Krok 1:</strong> Obejrzyj zdjęcie.
        </p>
        <p>
          🖱️ <strong>Krok 2:</strong> Najedź na mapę (desktop).
        </p>
        <p>
          📍 <strong>Krok 3:</strong> Kliknij na mapie.
        </p>
        <p>
          ✅ <strong>Krok 4:</strong> Kliknij „Zatwierdź".
        </p>
        <p>
          ⏱️ <strong>Krok 5:</strong> Masz 30 sekund/rundę.
        </p>
      </div>
    </div>

    <!-- Game Goal Section -->
    <div class="bg-blue-50 rounded-lg md:rounded-xl p-3 md:p-4 text-xs md:text-sm text-gray-700 border-l-4 border-blue-500">
      <p>
        🎯 Zdobądź punkty i wpisz nick do rankingu!
      </p>
    </div>

    <!-- Start Button -->
    <div class="text-center flex items-center justify-center py-2">
      <GameActionButton
        id="startGame"
        variant="success"
        size="lg"
        :full-width="false"
        :disabled="isLoading"
        @click="$emit('start-game')"
      >
        <template #icon>
          <GamepadIcon class="size-4 md:size-6" />
        </template>
        Rozpocznij grę
      </GameActionButton>
    </div>
  </GameModalShell>
</template>
