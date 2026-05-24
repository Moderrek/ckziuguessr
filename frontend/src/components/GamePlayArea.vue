<!--
  GamePlayArea.vue
  
  Main game play area showing the map for the current round
  Displays markers (player's guess and correct answer)
  Shows control buttons (Submit/Next Round/New Game)
  
  Props:
  - placeId: String - ID of current place
  - isRoundEnded: Boolean - whether round has ended
  - isGameEnded: Boolean - whether game has ended
  - roundNumber: Number - current round number
  - marker: Object - player's guess { x, y }
  - markerCorrect: Object - correct answer { x, y }
  - canSubmit: Boolean - whether player can submit
  - isLoading: Boolean - shows loading state
  
  Events:
  - marker-selected: emitted when player clicks map
  - submit-round: emitted when submit button clicked
  - next-round: emitted when next round button clicked
  - new-game: emitted when new game button clicked
  - image-loaded: emitted when background image loads
-->

<script setup>
import { ref } from 'vue'
import Map from '@/components/Map.vue'
import Marker from '@/components/Marker.vue'
import DashedLine from '@/components/DashedLine.vue'
import MapHolder from '@/components/MapHolder.vue'
import MapModal from '@/components/MapModal.vue'
import GameActionButton from '@/components/ui/GameActionButton.vue'

defineProps({
    placeId: {
        type: String,
        default: null,
    },
    isRoundEnded: {
        type: Boolean,
        default: false,
    },
    isGameEnded: {
        type: Boolean,
        default: false,
    },
    roundNumber: {
        type: Number,
        required: true,
    },
    marker: {
        type: Object,
        default: null,
    },
    markerCorrect: {
        type: Object,
        default: null,
    },
    canSubmit: {
        type: Boolean,
        default: false,
    },
    isLoading: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits(['marker-selected', 'submit-round', 'next-round', 'new-game', 'image-loaded'])

// State
const hovered = ref(false)
const mapWidth = ref(320)
const mapHeight = ref(240)
const showMapModal = ref(false)

// Dynamic map size based on hover
const currentMapWidth = () => (hovered.value ? 800 : mapWidth.value)
const currentMapHeight = () => (hovered.value ? 600 : mapHeight.value)
const currentMarkerSize = () => (hovered.value ? '16px' : '12px')
</script>

<template>
    <!-- Background Image Container -->
    <div class="fixed inset-0 -z-10 overflow-hidden">
        <slot name="image" />
        <!-- Loading Spinner -->
        <div v-if="isLoading"
            class="absolute inset-0 flex items-center justify-center animate-pulse bg-gray-300/50 z-10">
            <span class="text-gray-500 text-sm">Ładowanie zdjęcia...</span>
        </div>
    </div>

    <!-- Main Game Area -->
    <main class="relative w-full h-[calc(100vh-3.5rem)] md:h-[calc(100vh-56px)] flex flex-col m-0 p-0">
            <!-- Desktop: Map Holder with hover -->
            <div class="hidden md:block flex-1">
                <MapHolder @hovered="hovered = $event">
                    <!-- Map Component -->
                    <Map :can-mark="!isRoundEnded" @selected="emit('marker-selected', $event)" />

                    <!-- Player's Guess Marker (Red) -->
                    <Marker v-if="marker" :x="marker.x" :y="marker.y" color="#FF0000" :map-width="currentMapWidth()"
                        :map-height="currentMapHeight()" :size="currentMarkerSize()" />

                    <!-- Correct Answer Marker (Green) - shown after round ends -->
                    <Marker v-if="isRoundEnded && markerCorrect" :x="markerCorrect.x" :y="markerCorrect.y" color="#00FF00"
                        :map-width="currentMapWidth()" :map-height="currentMapHeight()" :size="currentMarkerSize()" />

                    <!-- Distance Line - shown after round ends -->
                    <DashedLine v-if="isRoundEnded && marker && markerCorrect" :x1="marker.x" :y1="marker.y"
                        :x2="markerCorrect.x" :y2="markerCorrect.y" :map-width="currentMapWidth()"
                        :map-height="currentMapHeight()" />

                    <!-- Help Text -->
                    <p v-if="!hovered && !isRoundEnded" class="mt-4 bg-indigo-100 rounded-full px-2 py-1 text-center text-sm">
                        Najedź na mapę, aby zaznaczyć lokację
                    </p>
                </MapHolder>
            </div>

            <!-- Mobile: Map Button + Modal -->
            <div class="block md:hidden flex-1">
                <button 
                    v-if="!showMapModal"
                    @click="showMapModal = true"
                    :disabled="isRoundEnded"
                    class="fixed bottom-4 left-4 z-20 h-12 w-12 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white shadow-lg transition-all duration-200 flex items-center justify-center text-xl">
                    🗺️
                </button>
            </div>

            <!-- Map Modal for Mobile -->
            <MapModal 
                v-if="showMapModal"
                :marker="marker"
                :is-round-ended="isRoundEnded"
                @marker-selected="emit('marker-selected', $event)"
                @submit-round="emit('submit-round'); showMapModal = false"
                @close="showMapModal = false"
            />

            <!-- Round Number Display -->
            <div class="absolute top-0 left-0">
                <p class="text-white drop-shadow font-bold text-2xl md:text-4xl ml-2 md:ml-4 mt-1 md:mt-2">
                    <span class="text-3xl md:text-5xl">{{ roundNumber }} </span>/ 5
                </p>
            </div>

            <!-- Control Buttons -->
            <div class="absolute bottom-0 right-0 p-3 md:p-8 flex flex-col-reverse gap-2 md:gap-4">
                <!-- Submit Button - shown when marker is selected -->
                <GameActionButton
                    v-if="marker && !isRoundEnded"
                    :disabled="isLoading"
                    variant="gradientSuccess"
                    size="lg"
                    :full-width="false"
                    @click="emit('submit-round')"
                >
                    Zatwierdź lokalizację
                </GameActionButton>

                <!-- Next Round Button - shown after round ends -->
                <button v-if="isRoundEnded && !isGameEnded" :disabled="isLoading" @click="emit('next-round')"
                    class="rounded-full bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-4 md:px-12 py-2 md:py-4 font-semibold text-sm md:text-xl text-white shadow-md hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap">
                    Następna runda
                </button>

                <!-- New Game Button - shown when game ends -->
                <button v-if="isGameEnded" :disabled="isLoading" @click="emit('new-game')"
                    class="rounded-full bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-4 md:px-12 py-2 md:py-4 font-semibold text-sm md:text-xl text-white shadow-md hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap">
                    Rozpocznij nową grę
                </button>
            </div>
    </main>
</template>

<style scoped>
/* Smooth fade-in animation for markers */
.fade-in {
    animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

/* Mobile responsiveness */
@media (max-width: 480px) {
    main {
        height: calc(100vh - 3.5rem) !important;
    }
}
</style>
