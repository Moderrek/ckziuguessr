<script setup>
import {onMounted, onUnmounted, ref} from "vue";
import axios from "axios";
import MapHolder from "@/components/MapHolder.vue";
import Marker from "@/components/Marker.vue";
import Map from "@/components/Map.vue";
import DashedLine from "@/components/DashedLine.vue";
import ClockIcon from "@/icons/ClockIcon.vue";
import LogoIcon from "@/icons/LogoIcon.vue";

import {API_URL} from "@/constants";

const gameId = ref(null);
const points = ref(0);
const isGameEnded = ref(false);
const totalPoints = ref(0);

const placeId = ref(null);
const roundNumber = ref(1);
const isRoundEnded = ref(false);

const marker = ref(null);
const markerCorrect = ref(null);

const roundSummaryMap = ref(null);

function createGame() {
  axios.get(`${API_URL}/api/game/new`).then((res) => {
    gameId.value = res.data.gameId;
    roundNumber.value = 1;
    isGameEnded.value = false;
    console.log("Created new game: ", gameId.value);

    fetchCurrentRound();
  });
}

function fetchCurrentRound() {
  console.log("Fetching current round");
  axios.get(`${API_URL}/api/game/${gameId.value}/round`).then((res) => {
    console.log("Current round: ", res.data);
    placeId.value = res.data.placeId;
    isRoundEnded.value = false;
    points.value = 0;
    marker.value = null;
    if (res.data.gameEnded) {
      isGameEnded.value = true;
    }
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
    totalPoints.value += points.value;
    roundNumber.value++;
    if (res.data.gameEnded) {
      isGameEnded.value = true;
    }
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

const mapSize = ref({
  width: 0,
  height: 0
});
function onMapResize(e) {
  mapSize.value = e;
}
</script>

<template>
  <header class="h-14 flex flex-row select-none">
    <div class="h-12 w-1/3 bg-zinc-950">
      <RouterLink to="/" class="flex items-center flex-row mt-1 ">
        <LogoIcon class="h-10 w-10 ml-2"/>
        <h1 class="text-white font-bold font-sans text-xl ml-1 font-poppins hover:underline">CKZiU Guessr</h1>
      </RouterLink>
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
       :src="`${API_URL}/api/resource/${placeId}`" alt="miejsce" draggable="false">

  <!--  During round  -->
  <main class="relative m-0 p-0">
    <MapHolder @hovered="handleHovered">
      <Map @selected="handleSelected" :can-mark="!isRoundEnded"/>
      <Marker v-if="marker" :x="marker.x" :y="marker.y" color="#FF0000" :map-width="hovered ? 800 : 320"
              :map-height="hovered ? 600 : 240" :size="hovered ? '16px' : '12px'"/>
      <Marker v-if="isRoundEnded && markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x"
              color="#00FF00" :map-width="hovered ? 800 : 320" :map-height="hovered ? 600 : 240"
              :size="hovered ? '16px' : '12px'"/>
      <DashedLine v-if="isRoundEnded && marker && markerCorrect" :y2="markerCorrect.y" :x2="markerCorrect.x"
                  :y1="marker.y"
                  :x1="marker.x" :hovered="hovered"/>
      <p v-if="!hovered" class="mt-4 bg-indigo-100 rounded-full px-2 py-1 text-center">Najedź na mapę, aby zaznaczyć
        lokację</p>
    </MapHolder>

    <div class="absolute bottom-0 right-0 p-8 flex flex-col-reverse gap-4">
      <button v-if="marker && !isRoundEnded"
              class="rounded-full bg-gradient-to-b from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-12 py-4 font-semibold text-xl text-white shadow-md hover:shadow-xl transition-all duration-200"
              @click="submitRound">Zatwierdź lokalizację
      </button>
      <button v-if="isRoundEnded"
              class="rounded-full bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-4 font-semibold text-xl text-white shadow-md hover:shadow-xl transition-all duration-200"
              @click="fetchCurrentRound">Następna runda
      </button>

      <button v-if="isGameEnded"
              class="rounded-full bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-4 font-semibold text-xl text-white shadow-md hover:shadow-xl transition-all duration-200"
              @click="createGame">Rozpocznij nową grę
      </button>


    </div>

    <div class="absolute top-0 left-0">
      <p class="text-white drop-shadow font-bold text-4xl ml-4 mt-2"><span
          class="text-5xl">{{ roundNumber + ' ' }}</span>/ 5</p>
    </div>
  </main>

  <div v-if="isGameEnded || !gameId || isRoundEnded"
       class="absolute left-0 top-0 w-screen h-screen flex items-center justify-center bg-black/90 z-9999">
    <div v-if="!gameId" class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 text-gray-800">

      <h2 class="text-3xl text-blue-600 font-bold text-center">Witaj w CKZiU Guessr!</h2>

      <p class="text-center text-gray-600">
        Twoim zadaniem jest zgadnąć, gdzie na terenie szkoły zostało zrobione zdjęcie. Masz 5 rund – jedno zdjęcie w
        każdej. Im bliżej trafisz, tym więcej punktów!
      </p>

      <div class="bg-gray-100 rounded-xl p-4 space-y-3">
        <h3 class="font-semibold text-lg">Jak grać? Krok po kroku:</h3>

        <p>👁️ <strong>Krok 1:</strong> Obejrzyj zdjęcie, które pojawi się na górze ekranu.</p>
        <p>🖱️ <strong>Krok 2:</strong> Najedź myszką na mapę – powiększy się, żebyś mógł <strong>kliknąć</strong>
          precyzyjnie.</p>
        <p>📍 <strong>Krok 3:</strong> Kliknij miejsce na mapie, gdzie Twoim zdaniem wykonano zdjęcie.</p>
        <p>✅ <strong>Krok 4:</strong> Po kliknięciu pojawi się <span class="text-green-600 font-semibold">przycisk „Zatwierdź lokalizację”</span>.
          Kliknij go!</p>
        <p>⏱️ <strong>Krok 5:</strong> Masz 30 sekund na każdą rundę. Po czasie odpowiedź zostanie zablokowana.</p>
      </div>

      <div class="bg-blue-50 rounded-xl p-4 text-sm text-gray-700">
        <p>🎯 Celem gry jest zdobycie jak największej liczby punktów. Po 5 rundach zobaczysz swój wynik i możesz wpisać
          nick do rankingu!</p>
      </div>

      <!-- Przycisk startowy -->
      <div class="text-center">
        <button id="startGame"
                @click="createGame"
                class="bg-green-600 hover:bg-green-700 text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200">
          Rozpocznij grę
        </button>
      </div>

    </div>

    <div v-if="isGameEnded"
         class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 text-gray-800">

      <h2 class="text-3xl text-blue-600 font-bold text-center">Koniec gry</h2>

      <p class="text-center text-gray-600">
        Wynik: <strong>{{ totalPoints }} pkt</strong> / 25 000 pkt
      </p>


      <div class="bg-gray-800 rounded-xl p-4 space-y-3 relative">
        <div class="relative space-y-0 space-x-0">
          <Map @map-size="onMapResize" />
          <Marker v-if="markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x"
                  color="#00FF00" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <Marker v-if="marker" :y="marker.y" :x="marker.x"
                  color="#FF0000" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
        </div>
      </div>

      <div class="bg-gray-100 rounded-xl p-4 space-y-3">
        <h3 class="font-semibold text-lg">Zapisz swój wynik:</h3>
        <input type="text" placeholder="Twoja nazwa"
               class="shadow appearance-none border  border-gray-400 hover:border-blue-500 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
               required minlength="4" maxlength="25"/>
        <button class="rounded-full px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700">Zapisz wynik
        </button>
      </div>

      <div class="bg-blue-50 rounded-xl p-4 text-sm text-gray-700">
        <p>Jeżeli chcesz aby twój wynik był widoczny w tablicy najwyższych wyników zapisz swój wynik z twoją nazwą!</p>
      </div>


      <!-- Przycisk startowy -->
      <div class="text-center">
        <button id="startGame"
                @click="createGame"
                class="bg-green-600 hover:bg-green-700 text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200">
          Rozpocznij nową grę
        </button>
      </div>

    </div>
    <div v-if="isRoundEnded && !isGameEnded"
         class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 text-gray-800">

      <h2 class="text-3xl text-blue-600 font-bold text-center">Wynik rundy [{{ roundNumber }} / 5]</h2>

      <div class="text-center text-gray-600">
        Otrzymane punkty: <strong>{{ points }} pkt</strong> / 5000 pkt<br>
        Odległość: {{ 100 }} m
      </div>

      <div class="bg-gray-800 rounded-xl p-4 space-y-3 relative">
        <div class="relative space-y-0 space-x-0">
          <Map @map-size="onMapResize" />
          <Marker v-if="markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x"
                  color="#00FF00" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <Marker v-if="marker" :y="marker.y" :x="marker.x"
                  color="#FF0000" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
        </div>
      </div>

      <!-- Przycisk startowy -->
      <div class="text-center">
        <button id="startGame"
                @click="fetchCurrentRound"
                class="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200">
          Następna runda
        </button>
      </div>

    </div>
  </div>
</template>

<style scoped lang="postcss"></style>