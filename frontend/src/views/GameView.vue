<script setup>
import { computed, ref, watch } from 'vue'
import { useGame } from '@/composables/useGame'
import { API_URL } from '@/constants'

import GameHeader from '@/components/GameHeader.vue'
import GamePlayArea from '@/components/GamePlayArea.vue'
import GameStartModal from '@/components/GameStartModal.vue'
import RoundResultModal from '@/components/RoundResultModal.vue'
import GameEndModal from '@/components/GameEndModal.vue'

const game = useGame()

const mapSize = ref({ width: 0, height: 0 })

const activeModal = computed(() => {
  if (!game.gameId.value) return 'start'
  if (game.isGameEnded.value) return 'end'
  if (game.isRoundEnded.value) return 'result'
  return null
})

const showModals = computed(() => activeModal.value !== null)

function handleMarkerSelected(event) {
  game.handleMarkerSelected(event)
}

function handleMapResize(size) {
  mapSize.value = size
}

function handleTimerEnd() {
  if (game.isRoundEnded.value) {
    return
  }

  if (!game.marker.value) {
    game.marker.value = { x: 0, y: 0 }
  }

  game.submitRound()
}
</script>

<template>
  <div class="relative w-full min-h-screen">
    <!-- Game Header -->
    <GameHeader
      :game-started="game.isGameStarted()"
      :round-end-timestamp="game.roundEndTimestamp.value"
      @timer-end="handleTimerEnd"
    />

    <!-- Game Play Area - contains map + image slot -->
    <GamePlayArea
      v-if="game.isGameStarted() && !showModals"
      :place-id="game.placeId.value"
      :is-round-ended="game.isRoundEnded.value"
      :is-game-ended="game.isGameEnded.value"
      :round-number="game.roundNumber.value"
      :marker="game.marker.value"
      :marker-correct="game.markerCorrect.value"
      :can-submit="game.canSubmitRound()"
      :is-loading="game.isApiFetching.value"
      @marker-selected="handleMarkerSelected"
      @submit-round="game.submitRound"
      @next-round="game.fetchCurrentRound"
      @new-game="game.createGame"
      @map-size="handleMapResize"
    >
      <!-- Background image slot for GamePlayArea -->
      <template #image>
        <img
          v-if="game.placeId.value"
          :src="`${API_URL}/api/resource/${game.placeId.value}`"
          alt="Zdjęcie miejsca do odgadnięcia"
          class="w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          :class="game.isImageLoaded.value ? 'opacity-100' : 'opacity-0'"
          @load="game.isImageLoaded.value = true"
          draggable="false"
        />
      </template>
    </GamePlayArea>

    <!-- Modal Overlay -->
    <div
      v-if="showModals"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-2 py-4 md:px-4 md:py-8 backdrop-blur-sm overflow-y-auto"
    >
      <!-- Start Game Modal -->
      <GameStartModal
        v-if="activeModal === 'start'"
        :is-loading="game.isApiFetching.value"
        @start-game="game.createGame"
      />

      <!-- Round Result Modal -->
      <RoundResultModal
        v-else-if="activeModal === 'result'"
        :round-number="game.roundNumber.value"
        :total-rounds="game.TOTAL_ROUNDS"
        :points="game.points.value"
        :distance="game.distance.value"
        :time="game.time.value"
        :marker="game.marker.value"
        :marker-correct="game.markerCorrect.value"
        :map-size="mapSize"
        :is-loading="game.isApiFetching.value"
        @next-round="game.fetchCurrentRound"
      />

      <!-- Game End Modal -->
      <GameEndModal
        v-else-if="activeModal === 'end'"
        :total-points="game.totalPoints.value"
        :max-points="game.MAX_ROUNDS_SCORE"
        :nickname="game.nickname.value"
        :marker="game.marker.value"
        :marker-correct="game.markerCorrect.value"
        :map-size="mapSize"
        :is-saving-score="game.savingScore.value"
        :saved-score="game.savedScore.value"
        :saving-score-message="game.savingScoreMessage.value"
        :is-loading="game.isApiFetching.value"
        @update:nickname="game.nickname.value = $event"
        @save-score="game.saveScore"
        @new-game="game.createGame"
      />
    </div>
  </div>
</template>
