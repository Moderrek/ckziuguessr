<!--
  RoundResultModal.vue
  
  Modal showing result of completed round
  Displays points, distance, and time taken
  Shows map with player's guess vs correct answer
  
  Props:
  - roundNumber: Number - current round number
  - totalRounds: Number - total rounds in game
  - points: Number - points earned in this round
  - distance: Number - distance in meters from target
  - time: Number - time taken in milliseconds
  - marker: Object - player's guess { x, y }
  - markerCorrect: Object - correct answer { x, y }
  - mapSize: Object - map dimensions { width, height }
  - isLoading: Boolean - shows loading state
  
  Events:
  - next-round: emitted when player clicks next round button
-->

<script setup>
import { ref } from 'vue'
import Map from '@/components/Map.vue'
import Marker from '@/components/Marker.vue'
import DashedLine from '@/components/DashedLine.vue'

defineProps({
    roundNumber: {
        type: Number,
        required: true,
    },
    totalRounds: {
        type: Number,
        required: true,
    },
    points: {
        type: Number,
        required: true,
    },
    distance: {
        type: Number,
        default: 0,
    },
    time: {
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
    mapSize: {
        type: Object,
        default: () => ({ width: 0, height: 0 }),
    },
    isLoading: {
        type: Boolean,
        default: false,
    },
})

defineEmits(['next-round'])

// Local map size state
const localMapSize = ref({ width: 320, height: 240 })

function handleMapSize(size) {
  localMapSize.value = size
}
</script>

<template>
    <div
        class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-blue-100 text-gray-800 animate-fade-in">
        <!-- Title -->
        <h2 class="text-3xl text-blue-600 font-bold text-center">
            Wynik rundy [{{ roundNumber }} / {{ totalRounds }}]
        </h2>

        <!-- Results Summary -->
        <div class="max-w-md mx-auto bg-white shadow-xl rounded-2xl p-6 text-center space-y-4">
            <!-- Points -->
            <div class="text-gray-700 text-lg">
                Otrzymane punkty:
                <br />
                <span class="text-green-600 font-bold text-2xl">{{ points }} pkt</span>
                <span class="text-gray-500 text-sm">/ 5000 pkt</span>
            </div>

            <!-- Distance -->
            <div v-if="distance !== null" class="text-gray-600">
                📍 Odległość od celu:
                <br />
                <span class="font-medium text-gray-800">{{ distance.toFixed(2) }} m</span>
            </div>

            <!-- Time -->
            <div class="text-gray-600">
                ⏱️ Czas reakcji:
                <br />
                <span class="font-medium text-gray-800">{{ (time / 1000).toFixed(2) }} s</span>
            </div>
        </div>

        <!-- Map with Markers -->
        <div class="rounded-xl space-y-3 relative">
            <!-- Round Map Display -->
            <div class="bg-white rounded-xl p-4 relative shadow-inner border border-gray-200">
                <div class="relative">
                    <Map @map-size="handleMapSize" />

                    <!-- Player's Guess (Red) -->
                    <Marker v-if="marker" :x="marker.x" :y="marker.y" color="#FF0000" :map-width="localMapSize.width"
                        :map-height="localMapSize.height" size="16px" />

                    <!-- Correct Answer (Green) -->
                    <Marker v-if="markerCorrect" :x="markerCorrect.x" :y="markerCorrect.y" color="#00FF00"
                        :map-width="localMapSize.width" :map-height="localMapSize.height" size="16px" />

                    <!-- Line Between Points -->
                    <DashedLine v-if="marker && markerCorrect" :x1="marker.x" :y1="marker.y" :x2="markerCorrect.x"
                        :y2="markerCorrect.y" :map-width="localMapSize.width" :map-height="localMapSize.height" />
                </div>
            </div>

            <!-- Map Legend -->
            <div class="bg-gray-100 rounded-xl p-3 text-sm text-gray-700 space-y-2">
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500" />
                    <span>Twoja odpowiedź</span>
                </div>
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-green-500" />
                    <span>Poprawna lokalizacja</span>
                </div>
            </div>

            <!-- Next Round Button -->
            <div class="text-center">
                <button id="nextRound" :disabled="isLoading" @click="$emit('next-round')"
                    class="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200">
                    Następna runda
                </button>
            </div>
        </div>
    </div>
</template>
