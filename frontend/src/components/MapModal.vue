<!--
  MapModal.vue
  
  Fullscreen map modal for mobile devices
  Allows player to select location on large interactive map
  
  Props:
  - marker: Object - player's current guess { x, y }
  - isRoundEnded: Boolean - whether round has ended
  
  Events:
  - marker-selected: emitted when player clicks map
  - close: emitted when player wants to close modal
-->

<script setup>
import { computed, ref } from 'vue'
import Map from '@/components/Map.vue'
import Marker from '@/components/Marker.vue'
import GameActionButton from '@/components/ui/GameActionButton.vue'

// Props
const props = defineProps({
    marker: {
        type: Object,
        default: null,
    },
    isRoundEnded: {
        type: Boolean,
        default: false,
    },
})

// Emits
const emit = defineEmits([
    "marker-selected",
    "submit-round",
    "close"
]);

// Local state
const mapSize = ref({ width: 800, height: 600 });

// Computed properties
const hasSelection = computed(() => props.marker !== null);

// Handlers
const handleMapSize = (size) => mapSize.value = size;
const handleMarkerSelected = (event) => emit('marker-selected', event)

</script>

<template>
    <div class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-2 md:p-4">
        <div
            class="flex h-[calc(100vh-1rem)] md:h-[calc(100vh-2rem)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-gray-900 shadow-2xl">
            <!-- Header -->
            <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-blue-700 shrink-0">
                <h2 class="text-white font-bold text-lg">Wybierz lokalizację</h2>
                <button @click="emit('close')" class="text-white hover:bg-blue-800 p-2 rounded-lg transition">
                    ✕
                </button>
            </div>

            <!-- Map Container -->
            <div class="flex-1 overflow-hidden bg-gray-900 flex items-center justify-center">
                <div class="relative">
                    <!-- Map -->
                    <Map :can-mark="!isRoundEnded" @selected="handleMarkerSelected" @map-size="handleMapSize" />

                    <!-- Player's Guess Marker -->
                    <Marker v-if="marker" :x="marker.x" :y="marker.y" color="#FF0000" :map-width="mapSize.width"
                        :map-height="mapSize.height" size="20px" />
                </div>
            </div>

            <!-- Footer with Actions -->
            <footer class="flex flex-col gap-3 p-4 bg-gray-800 text-white border-t border-gray-700 shrink-0">
                <!-- Selection Info -->
                <div class="flex items-center justify-between gap-4 text-sm">
                    <div class="flex items-center gap-2">
                        <div class="w-4 h-4 rounded-full bg-red-500"></div>
                        <span>Twoja odpowiedź</span>
                    </div>
                    <span v-if="hasSelection" class="text-green-300 font-semibold">Zaznaczono punkt</span>
                    <span v-else class="text-gray-300">Kliknij na mapę</span>
                </div>

                <!-- Action Buttons -->
                <div class="flex gap-2">
                    <GameActionButton @click="emit('close')" variant="outline" size="md" :full-width="true">
                        Zamknij
                    </GameActionButton>
                    <GameActionButton v-if="marker" @click="emit('submit-round')" variant="gradientSuccess" size="md"
                        :full-width="true">
                        Zatwierdź lokalizację
                    </GameActionButton>
                </div>
            </footer>

        </div>
    </div>
</template>

<style scoped>

</style>
