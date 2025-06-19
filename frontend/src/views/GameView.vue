<script setup>
import {onMounted, onUnmounted, ref} from "vue";
import axios from "axios";
import MapHolder from "@/components/MapHolder.vue";
import Marker from "@/components/Marker.vue";
import Map from "@/components/Map.vue";
import DashedLine from "@/components/DashedLine.vue";
import ClockIcon from "@/icons/ClockIcon.vue";
import ArrowIcon from "@/icons/ArrowIcon.vue";
import LogoIcon from "@/icons/LogoIcon.vue";

const API_URL = `http://127.0.0.1:80`;

const gameId = ref(null);
const points = ref(0);

const placeId = ref(null);
const roundNumber = ref(1);
const isRoundEnded = ref(false);

const marker = ref(null);
const markerCorrect = ref(null);

onMounted(() => {
  createGame();
});

function createGame() {
  axios.get(`${API_URL}/api/game/new`).then((res) => {
    gameId.value = res.data.gameId;
    console.log("Created new game: ", gameId.value);

    fetchCurrentRound();
  });
}

function fetchCurrentRound() {
  console.log("Fetching current round");
  axios.get(`${API_URL}/api/game/${gameId.value}/round`).then((res) => {
    console.log("Current round: ", res.data);
    placeId.value = res.data.id;
    isRoundEnded.value = false;
    points.value = 0;
    marker.value = null;
    roundNumbersadasdsdadadasd
  });
}

function submitRound() {
  console.log("Submitting...");
  axios.post(`${API_URL}/api/game/${gameId.value}/round`, {
    x: marker.value !== null ? marker.value.x : null,
    y: marker.value !== null ? marker.value.y : null,
  }).then((res) => {
    isRoundEnded.value = true;
    console.log(res.data)
    markerCorrect.value = {
      x: res.data.placeX,
      y: res.data.placeY
    };
    points.value = res.data.points;
  });
}

function handleSelected(event) {
  marker.value = event;
}

const hovered = ref(false);
function handleHovered(event) {
  hovered.value = event;
}

// Timer
const timer = ref(60);
const interval = ref(null);
onMounted(() => {
  interval.value = setInterval(() => {
    if (timer.value > 0) {
      timer.value--;
    } else {
      clearInterval(interval.value);
      isRoundEnded.value = true;
      submitRound();
    }
  }, 1000);
});

onUnmounted(() => {
  clearInterval(interval.value);
})
</script>

<template>
  <header class="h-14 flex flex-row select-none">
    <div class="h-12 w-1/3 bg-zinc-950 flex items-center">
      <LogoIcon class="h-10 w-10 ml-2"/>
      <h1 class="text-white font-bold font-sans text-xl ml-1 font-poppins">CKZiU Guessr</h1>
    </div>
    <div class="flex-1 bg-zinc-900 h-16 rounded-b-xl flex items-center justify-center">
      <h1 class="text-2xl font-bold text-white">{{ points }} / 5,000 punktów</h1>
      <div v-if="timer !== 0" class="h-12 w-12 relative flex items-center justify-center">
        <ClockIcon class="h-12 w-12 text-white absolute top-0 left-50%"/>
        <span class="absolute top-2 left-50% text-white font-bold text-xl">{{ timer }}</span>
      </div>
    </div>
    <div class="h-12 w-1/3 bg-zinc-950">

    </div>
  </header>
  <img v-if="placeId" class="absolute top-0 left-0 w-screen h-screen z-[-999] object-cover select-none"
       :src="`${API_URL}/api/places/${placeId}`" alt="miejsce" draggable="false">

  <!--  During round  -->
  <main class="relative m-0 p-0">
    <MapHolder @hovered="handleHovered">
      <Map @selected="handleSelected" :can-mark="!isRoundEnded"/>
      <Marker v-if="marker" :x="marker.x" :y="marker.y" :hovered="hovered" color="#FF0000"/>
      <Marker v-if="isRoundEnded && markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x" :hovered="hovered" color="#00FF00"/>
      <DashedLine v-if="isRoundEnded && marker && markerCorrect" :y2="markerCorrect.y" :x2="markerCorrect.x" :y1="marker.y"
                  :x1="marker.x" :hovered="hovered"/>
      <p v-if="!hovered" class="mt-4 bg-indigo-100 rounded-full px-2 py-1 text-center">Najedź na mapę, aby zaznaczyć
        lokację</p>
    </MapHolder>

    <div v-if="marker" class="absolute bottom-0 right-0 p-8 flex flex-row gap-4 items-center justify-center">
      <p class="text-white drop-shadow-lg font-bold text-2xl">Zatwierdź lokację</p>
      <button
          class="bg-indigo-600 border-2 border-indigo-700 h-20 w-20 rounded-full flex items-center justify-center text-4xl font-bold text-white drop-shadow-lg"
          @click="submitRound">
        <ArrowIcon class="m-0 p-0"/>
      </button>
    </div>

    <div class="absolute top-0 left-0">
      <p class="text-white drop-shadow font-bold text-4xl ml-4 mt-2"><span class="text-5xl">1 </span>/ 5</p>
    </div>

    <button class="ml-60 bg-indigo-500 disabled:opacity-60 text-white px-4 py-2 rounded-md" @click="fetchCurrentRound">
      Fetchuj
    </button>
    <!--    <button class="bg-red-500 disabled:opacity-60 text-white px-4 py-2 rounded-md" :disabled="isRoundEnded" @click="sendMarker">Koniec</button>-->
  </main>
</template>

<style scoped lang="postcss"></style>