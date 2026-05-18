<!--
  GameEndModal.vue
  
  Modal displayed when game ends
  Shows final score and option to save score with nickname
  Displays map with last round's markers
  
  Props:
  - totalPoints: Number - final score
  - maxPoints: Number - maximum possible score
  - nickname: String (v-model) - player's nickname
  - marker: Object - player's last guess { x, y }
  - markerCorrect: Object - correct answer { x, y }
  - mapSize: Object - map dimensions { width, height }
  - isSavingScore: Boolean - shows saving state
  - savedScore: Boolean - whether score was saved
  - savingScoreMessage: String - message from server
  - isLoading: Boolean - shows loading state
  
  Events:
  - update:nickname - emitted when nickname changes
  - save-score: emitted when save button clicked
  - new-game: emitted when new game button clicked
  - home: emitted when home button clicked
-->

<script setup>
import { computed, ref } from 'vue'
import Map from '@/components/Map.vue'
import Marker from '@/components/Marker.vue'
import DashedLine from '@/components/DashedLine.vue'
import Spinner from '@/components/Spinner.vue'
import LinkIcon from '@/icons/LinkIcon.vue'
import GamepadIcon from '@/icons/GamepadIcon.vue'

const props = defineProps({
    totalPoints: {
        type: Number,
        required: true,
    },
    maxPoints: {
        type: Number,
        required: true,
    },
    nickname: {
        type: String,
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
    isSavingScore: {
        type: Boolean,
        default: false,
    },
    savedScore: {
        type: Boolean,
        default: false,
    },
    savingScoreMessage: {
        type: String,
        default: null,
    },
    isLoading: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits(['update:nickname', 'save-score', 'new-game', 'home'])

// Computed property for percentage score
const scorePercentage = computed(() => {
    return ((props.totalPoints / props.maxPoints) * 100).toFixed(1)
})

// Computed property for button text
const saveButtonText = computed(() => {
    if (props.isSavingScore) return 'Zapisywanie...'
    if (props.savedScore) return 'Zapisano wynik'
    return 'Zapisz wynik'
})

// Guard: disable save button when score is saved or saving
const isSaveDisabled = computed(() => props.isSavingScore || props.savedScore)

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
            Podsumowanie gry
        </h2>

        <!-- Final Score Display -->
        <div class="text-gray-700 text-lg text-center">
            <div class="text-green-600 font-bold text-3xl">
                {{ totalPoints }} pkt
            </div>
            <div class="text-gray-500 text-sm">
                / {{ maxPoints }} pkt ({{ scorePercentage }}%)
            </div>
        </div>

        <!-- Final Map with Markers -->
        <div class="rounded-xl space-y-3 relative">
            <div>
                <!-- Final Map with Markers -->
                <div class="bg-white rounded-xl p-4 relative shadow-inner border border-gray-200">
                    <div class="relative">
                        <Map @map-size="handleMapSize" />

                        <!-- Player's Last Guess (Red) -->
                        <Marker v-if="marker" :x="marker.x" :y="marker.y" color="#FF0000"
                            :map-width="localMapSize.width" :map-height="localMapSize.height" size="16px" />

                        <!-- Correct Answer (Green) -->
                        <Marker v-if="markerCorrect" :x="markerCorrect.x" :y="markerCorrect.y" color="#00FF00"
                            :map-width="localMapSize.width" :map-height="localMapSize.height" size="16px" />

                        <!-- Line Between Points -->
                        <DashedLine v-if="marker && markerCorrect" :x1="marker.x" :y1="marker.y" :x2="markerCorrect.x"
                            :y2="markerCorrect.y" :map-width="localMapSize.width" :map-height="localMapSize.height" />
                    </div>
                </div>

                <!-- Score Submission Section -->
                <div class="bg-gray-100 rounded-xl p-4 space-y-3">
                    <h3 class="font-semibold text-lg">
                        Zapisz swój wynik:
                    </h3>

                    <!-- Nickname Input -->
                    <input type="text" placeholder="Twoja nazwa" :value="nickname"
                        @input="emit('update:nickname', $event.target.value)" :disabled="isSaveDisabled" minlength="4"
                        maxlength="25"
                        class="shadow appearance-none border border-gray-400 hover:border-blue-500 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-600 disabled:bg-gray-200" />

                    <!-- Save Button -->
                    <button :disabled="isSaveDisabled" @click="emit('save-score')"
                        class="rounded-full px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed flex items-center justify-center gap-2 w-full transition-colors">
                        <Spinner :loading="isSavingScore" class="inline-block size-5" />
                        {{ saveButtonText }}
                    </button>

                    <!-- Server Message -->
                    <p v-if="savingScoreMessage" class="text-sm text-gray-800">
                        {{ savingScoreMessage }}
                    </p>
                </div>
            </div>

            <!-- Info Section -->
            <div class="bg-blue-50 rounded-xl p-4 text-sm text-gray-700">
                <p>
                    Jeżeli chcesz aby twój wynik był widoczny w tablicy najwyższych wyników zapisz swój wynik z
                    twoją nazwą!
                </p>
            </div>

            <!-- Action Buttons -->
            <div class="text-center flex flex-row justify-between gap-2">
                <RouterLink id="homePage" to="/"
                    class="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center justify-center gap-2">
                    <LinkIcon class="size-5" />
                    Strona główna
                </RouterLink>
                <button id="newGame" :disabled="isLoading" @click="emit('new-game')"
                    class="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center justify-center gap-2">
                    <GamepadIcon class="size-5" />
                    Nowa gra
                </button>
            </div>
        </div>
    </div>
</template>
