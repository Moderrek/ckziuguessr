<script setup>
import Leaderboard from "@/components/home/Leaderboard.vue";
import Header from "@/components/Header.vue";

import KoniecGry from "@/assets/koniec-gry.webp";
</script>

<template>
  <Header/>
  <section class="max-w-3xl mx-auto px-6 py-12 text-gray-800">
    <h1 class="text-4xl font-bold text-blue-600 text-center mb-2">Tablica wyników</h1>
    <h3 class="text-sm font-semibold text-gray-500 text-center mb-4">Najlepsze wyniki z gry</h3>

    <div class="mt-8">
      <Leaderboard :refresh="true"/>
    </div>

    <p class="text-sm text-gray-500">
      <span class="inline-block size-2 rounded-full bg-green-400 animate-pulse ml-1 mr-1"></span>
      Wyniki z tablicy wników są aktualizowane na bieżąco
    </p>

    <h4 class="mt-8 font-semibold text-xl">Jak zapisać się w tablicy wyników?</h4>
    <p class="text-lg mt-2">Aby zapisać się w tablicy wników musisz zagrać w grę CKZiU Guessr, a po zakończeniu gry
      podać swoją nazwe i zapisać wynik. Bez zapisania swojej nazwy wynik gry się nie zapisze.</p>
    <div class="flex items-center justify-center w-full">
      <img :src="KoniecGry" alt="jak wygląda koniec gry" class="rounded shadow"/>
    </div>
  </section>
</template>
