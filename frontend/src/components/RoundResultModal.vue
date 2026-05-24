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
import { ref, computed, onMounted } from 'vue'
import Map from '@/components/Map.vue'
import Marker from '@/components/Marker.vue'
import DashedLine from '@/components/DashedLine.vue'
import GameModalShell from '@/components/ui/GameModalShell.vue'
import GameActionButton from '@/components/ui/GameActionButton.vue'

const animatedPoints = ref(0)
const showMarkers = ref(false)

const props = defineProps({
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

// Format distance - show km if > 1000m
const formattedDistance = computed(() => {
  if (props.distance > 1000) {
    return `${(props.distance / 1000).toFixed(2)} km`
  }
  return `${props.distance.toFixed(2)} m`
})

// Countup animation for points
onMounted(() => {
  let current = 0
  const target = props.points
  const increment = target / 30
  const interval = 50
  
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      animatedPoints.value = target
      clearInterval(timer)
      showMarkers.value = true
    } else {
      animatedPoints.value = Math.floor(current)
    }
  }, interval)
})
</script>

<template>
    <GameModalShell>
        <!-- Title -->
        <h2 class="text-xl md:text-3xl text-blue-600 font-bold text-center sticky top-0 bg-white py-2">
            Wynik rundy [{{ roundNumber }} / {{ totalRounds }}]
        </h2>

        <!-- Results Summary -->
        <div class="max-w-sm mx-auto bg-white shadow-lg rounded-xl p-3 md:p-6 text-center space-y-1 md:space-y-4 border-l-4 border-blue-500">
            <!-- Points -->
            <div class="text-gray-700 text-base md:text-lg">
                Otrzymane punkty:
                <br />
                <span class="text-green-600 font-bold text-xl md:text-2xl">{{ animatedPoints }} pkt</span>
                <br />
                <span class="text-gray-500 text-xs md:text-sm">/ 5000 pkt</span>
            </div>

            <!-- Distance -->
            <div v-if="distance !== null" class="text-gray-600 text-sm md:text-base">
                📍 Odległość:
                <br />
                <span class="font-medium text-gray-800 text-base md:text-lg">{{ formattedDistance }}</span>
            </div>

            <!-- Time -->
            <div class="text-gray-600 text-sm md:text-base">
                ⏱️ Czas:
                <br />
                <span class="font-medium text-gray-800 text-base md:text-lg">{{ (time / 1000).toFixed(2) }} s</span>
            </div>
        </div>

        <!-- Map with Markers -->
        <div class="rounded-lg space-y-2 md:space-y-3 relative">
            <!-- Round Map Display -->
            <div class="bg-white rounded-lg p-2 md:p-4 relative shadow-inner border border-gray-200">
                <div class="relative">
                    <Map @map-size="handleMapSize" />

                    <!-- Player's Guess (Red) -->
                    <Marker v-if="marker && showMarkers" :x="marker.x" :y="marker.y" color="#FF0000" :map-width="localMapSize.width"
                        :map-height="localMapSize.height" size="16px" class="animate-fade-in" />

                    <!-- Correct Answer (Green) -->
                    <Marker v-if="markerCorrect && showMarkers" :x="markerCorrect.x" :y="markerCorrect.y" color="#00FF00"
                        :map-width="localMapSize.width" :map-height="localMapSize.height" size="16px" class="animate-fade-in" />

                    <!-- Line Between Points -->
                    <DashedLine v-if="marker && markerCorrect && showMarkers" :x1="marker.x" :y1="marker.y" :x2="markerCorrect.x"
                        :y2="markerCorrect.y" :map-width="localMapSize.width" :map-height="localMapSize.height" />
                </div>
            </div>

            <!-- Map Legend -->
            <div class="bg-gray-100 rounded-lg p-2 md:p-3 text-xs md:text-sm text-gray-700 space-y-1">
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
            <div class="text-center py-2">
                <GameActionButton id="nextRound" variant="primary" size="lg" :disabled="isLoading" @click="$emit('next-round')">
                    Następna runda
                </GameActionButton>
            </div>
        </div>
    </GameModalShell>
</template>
