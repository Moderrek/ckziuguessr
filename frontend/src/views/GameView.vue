<script setup>
import {onMounted, onUnmounted, ref} from "vue";
import axios from "axios";
import MapHolder from "@/components/MapHolder.vue";
import Marker from "@/components/Marker.vue";
import Map from "@/components/Map.vue";
import DashedLine from "@/components/DashedLine.vue";
import LogoIcon from "@/icons/LogoIcon.vue";

axios.defaults.timeout = 5000;
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.headers.post['Accept'] = 'application/json';

import {API_URL} from "@/constants";
import GameTimer from "@/components/GameTimer.vue";
import LinkIcon from "@/icons/LinkIcon.vue";
import GamepadIcon from "@/icons/GamepadIcon.vue";
import Spinner from "@/components/Spinner.vue";

const gameId = ref(null);
const points = ref(0);
const isGameEnded = ref(false);
const totalPoints = ref(0);
const distance = ref(0);
const time = ref(0);

const isApiFetching = ref(false);

const placeId = ref(null);
const roundNumber = ref(1);
const isRoundEnded = ref(false);

const marker = ref(null);
const markerCorrect = ref(null);

const isImageLoaded = ref(false);
const roundEndTimestamp = ref(0);

async function createGame() {
  console.log("Creating new game");
  isApiFetching.value = true;
  let response;
  try {
    response = await axios.get(`${API_URL}/api/game/new`);
    isApiFetching.value = false;
  } catch (e) {
    isApiFetching.value = false;
    console.error("Failed to create game", e);
    setTimeout(() => {
      fetchCurrentRound();
    }, 100);
    return;
  } finally {
    isApiFetching.value = false;
  }

  const data = response.data;

  gameId.value = data.gameId;
  totalPoints.value = 0;
  roundNumber.value = 1;
  isGameEnded.value = false;
  savedScore.value = false;
  savingScore.value = false;
  savingScoreMessage.value = null;
  console.log("Created new game: ", gameId.value);

  await fetchCurrentRound();
}

async function fetchCurrentRound() {
  console.log("Fetching current round");

  isApiFetching.value = true;
  let response;
  try {
    response = await axios.get(`${API_URL}/api/game/${gameId.value}/round`);
    isApiFetching.value = false;
  } catch (e) {
    isApiFetching.value = false;
    console.error("Failed to fetch current round", e);
    setTimeout(() => {
      fetchCurrentRound();
    }, 100);
    return;
  } finally {
    isApiFetching.value = false;
  }

  const data = response.data;

  console.log("Current round: ", data);
  placeId.value = data.placeId;
  // isImageLoaded.value = false;
  roundNumber.value = data.roundNumber;
  roundEndTimestamp.value = data.ends;

  // Reset values
  isRoundEnded.value = false;
  points.value = 0;
  marker.value = null;

  if (data.gameEnded)
    isGameEnded.value = true;
}

async function submitRound() {
  if (isRoundEnded.value || isApiFetching.value) return;
  const submit = {
    x: marker.value !== null ? marker.value.x : null,
    y: marker.value !== null ? marker.value.y : null,
  };
  console.log("Submitting...", submit);
  isApiFetching.value = true;
  let response;
  try {
    response = await axios.post(`${API_URL}/api/game/${gameId.value}/round`, submit);
    isApiFetching.value = false;
  } catch (e) {
    isApiFetching.value = false;
    console.error("Failed to submitRound", e);
    return;
  } finally {
    isApiFetching.value = false;
  }

  const data = response.data;
  console.log("Submitted", data);

  isRoundEnded.value = true;
  console.log(data);
  markerCorrect.value = {
    x: data.placeX,
    y: data.placeY
  };
  points.value = data.points;
  distance.value = data.meterDistance;
  time.value = data.time;
  totalPoints.value += points.value;
  if (data.gameEnded) {
    isGameEnded.value = true;
  }
}

function handleSelected(event) {
  marker.value = event;
}

const hovered = ref(false);

function handleHovered(event) {
  hovered.value = event;
}

const mapSize = ref({
  width: 0,
  height: 0
});

function onMapResize(e) {
  mapSize.value = e;
}

const nickname = ref('');
const savedScore = ref(false);
const savingScore = ref(false);
const savingScoreMessage = ref(null);

async function saveScore() {
  savingScore.value = true;
  let response;
  try {
    response = await axios.post(`${API_URL}/api/game/${gameId.value}/`, {
      nickname: nickname.value,
    });
    savingScore.value = false;
  } catch (e) {
    console.error("Failed to save score", e);
    savingScore.value = false;
    savedScore.value = false;
    return;
  } finally {
    savingScore.value = false;
  }

  const data = response.data;
  savedScore.value = data.success;
  savingScoreMessage.value = data.message;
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
      <!--      <h1 class="text-2xl font-bold text-white">{{ points }} / 5,000 punktów</h1>-->
      <GameTimer :target-timestamp="roundEndTimestamp" @timer-end="submitRound"/>
    </div>
    <div class="h-12 w-1/3 bg-zinc-950">

    </div>
  </header>

  <div class="absolute w-screen h-screen -z-10 mx-auto aspect-video rounded-2xl overflow-hidden shadow-xl bg-gray-200">
    <!-- Loader -->
    <div v-if="!isImageLoaded" class="absolute inset-0 flex items-center justify-center animate-pulse bg-gray-300 z-10">
      <span class="text-gray-500 text-sm">Ładowanie zdjęcia...</span>
    </div>

    <!-- Zdjęcie -->
    <img
        :src="`${API_URL}/api/resource/${placeId}`"
        alt="Zdjęcie miejsca"
        class="w-full h-full object-cover transition-opacity transition-all duration-700 ease-in-out select-none"
        :class="{ 'opacity-0': !isImageLoaded, 'opacity-100': isImageLoaded }"
        @load="isImageLoaded = true"
        draggable="false"
    />
  </div>

  <!--  <img v-if="placeId" class="absolute top-0 left-0 w-screen h-screen z-[-999] object-cover select-none"-->
  <!--       :src="`${API_URL}/api/resource/${placeId}`" alt="miejsce" draggable="false">-->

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
                  :x1="marker.x" :map-width="hovered ? 800 : 320" :map-height="hovered ? 600 : 240"/>
      <p v-if="!hovered" class="mt-4 bg-indigo-100 rounded-full px-2 py-1 text-center">Najedź na mapę, aby zaznaczyć
        lokację</p>
    </MapHolder>

    <div class="absolute bottom-0 right-0 p-8 flex flex-col-reverse gap-4">
      <button v-if="marker && !isRoundEnded"
              :disabled="isApiFetching"
              class="rounded-full bg-gradient-to-b from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-12 py-4 font-semibold text-xl text-white shadow-md hover:shadow-xl transition-all duration-200"
              @click="submitRound">Zatwierdź lokalizację
      </button>
      <button v-if="isRoundEnded"
              :disabled="isApiFetching"
              class="rounded-full bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-4 font-semibold text-xl text-white shadow-md hover:shadow-xl transition-all duration-200"
              @click="fetchCurrentRound">Następna runda
      </button>

      <button v-if="isGameEnded"
              :disabled="isApiFetching"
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
    <div v-if="!gameId"
         class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-blue-100 text-gray-800 animate-fade-in">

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
      <div class="text-center flex items-center justify-center">
        <button id="startGame"
                :disabled="isApiFetching"
                @click="createGame"
                class="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center gap-1">
          <GamepadIcon class="size-6"/>
          Rozpocznij grę
        </button>
      </div>

    </div>

    <div v-if="isGameEnded"
         class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-blue-100 text-gray-800 animate-fade-in">

      <h2 class="text-3xl text-blue-600 font-bold text-center">Podsumowanie gry</h2>

      <div class="text-gray-700 text-lg text-center">
        <span class="text-green-600 font-bold text-2xl">{{ totalPoints }} pkt</span>
        <span class="text-gray-500 text-sm">/ 25 000 pkt</span>
      </div>


      <div class="bg-gray-800 rounded-xl p-4 space-y-3 relative">
        <div class="relative space-y-0 space-x-0">
          <Map @map-size="onMapResize"/>
          <Marker v-if="markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x"
                  color="#00FF00" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <Marker v-if="marker" :y="marker.y" :x="marker.x"
                  color="#FF0000" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <DashedLine v-if="marker && markerCorrect" :map-width="mapSize.width" :map-height="mapSize.height"
                      :x1="marker.x" :y1="marker.y" :x2="markerCorrect.x" :y2="markerCorrect.y"/>
        </div>
      </div>

      <div class="bg-gray-100 rounded-xl p-4 space-y-3">
        <h3 class="font-semibold text-lg">Zapisz swój wynik:</h3>
        <input type="text" placeholder="Twoja nazwa"
               class="shadow appearance-none border  border-gray-400 hover:border-blue-500 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
               required minlength="4" maxlength="25" v-model="nickname" :disabled="savingScore || savedScore"/>
        <button :disabled="savingScore || savedScore"
                @click="saveScore"
                class="rounded-full px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed flex items-center gap-2">
          <Spinner :loading="savingScore" class="inline-block size-5"/>
          {{ savingScore ? "Zapisywanie..." : (savedScore ? "Zapisano wynik" : "Zapisz wynik") }}
        </button>
        <p v-if="savingScoreMessage" class="text-sm text-gray-800">{{ savingScoreMessage }}</p>
      </div>

      <div class="bg-blue-50 rounded-xl p-4 text-sm text-gray-700">
        <p>Jeżeli chcesz aby twój wynik był widoczny w tablicy najwyższych wyników zapisz swój wynik z twoją nazwą!</p>
      </div>


      <!-- Przycisk startowy -->
      <div class="text-center flex flex-row justify-between">
        <RouterLink id="homePage"
                    to="/"
                    class="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center gap-1">
          <LinkIcon class="size-6"/>
          Strona główna
        </RouterLink>
        <button id="startGame"
                :disabled="isApiFetching"
                @click="createGame"
                class="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200 flex flex-row items-center gap-1">
          <GamepadIcon class="size-6"/>
          Rozpocznij nową grę
        </button>
      </div>

    </div>
    <div v-if="isRoundEnded && !isGameEnded"
         class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-blue-100 text-gray-800 animate-fade-in">

      <h2 class="text-3xl text-blue-600 font-bold text-center">Wynik rundy [{{ roundNumber }} / 5]</h2>

      <div class="max-w-md mx-auto bg-white shadow-xl rounded-2xl p-6 text-center space-y-4">
        <div class="text-gray-700 text-lg">
          Otrzymane punkty:
          <span class="text-green-600 font-bold text-2xl">{{ points }} pkt</span>
          <span class="text-gray-500 text-sm">/ 5000 pkt</span>
        </div>

        <div v-if="distance" class="text-gray-600">
          📍 Odległość od celu:
          <span class="font-medium text-gray-800">{{ distance.toFixed(2) }} m</span>
        </div>

        <div class="text-gray-600">
          ⏱️ Czas reakcji:
          <span class="font-medium text-gray-800">{{ (time / 1000).toFixed(2) }} s</span>
        </div>
      </div>

      <div class="bg-gray-800 rounded-xl p-4 space-y-3 relative shadow-inner">
        <div class="relative space-y-0 space-x-0">
          <Map @map-size="onMapResize"/>
          <Marker v-if="markerCorrect" :y="markerCorrect.y" :x="markerCorrect.x"
                  color="#00FF00" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <Marker v-if="marker" :y="marker.y" :x="marker.x"
                  color="#FF0000" :map-width="mapSize.width" :map-height="mapSize.height"
                  size="16px"/>
          <DashedLine v-if="marker && markerCorrect" :map-width="mapSize.width" :map-height="mapSize.height"
                      :x1="marker.x" :y1="marker.y" :x2="markerCorrect.x" :y2="markerCorrect.y"/>
        </div>
      </div>

      <div class="text-center">
        <button id="startGame"
                :disabled="isApiFetching"
                @click="fetchCurrentRound"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-wait text-white text-lg px-6 py-3 rounded-full font-semibold transition-all duration-200">
          Następna runda
        </button>
      </div>

    </div>
  </div>
</template>