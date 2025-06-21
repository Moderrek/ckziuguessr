<script setup>
import Background from "@/assets/background.webp";

import Galeria1 from "@/assets/galeria1.webp";
import Galeria2 from "@/assets/galeria2.webp";
import Galeria3 from "@/assets/galeria3.webp"

import GamepadIcon from "@/icons/GamepadIcon.vue";
import LinkIcon from "@/icons/LinkIcon.vue";
</script>

<template>
  <div class="fixed top-0 left-0 h-screen w-screen -z-10">
    <img :src="Background" class="w-full h-full -z-10 object-cover" alt="" loading="lazy">
  </div>

  <header class="bg-white shadow-md rounded-b-3xl px-6 py-4 max-w-4xl mx-auto border-2 border-gray-200">
    <h1 class="text-4xl font-bold text-center text-blue-600">CKZiU Guessr</h1>
    <p class="text-center text-gray-500 mt-1">Zgadnij miejsce na terenie szkoły</p>
  </header>

  <main class="max-w-4xl mx-auto p-6 space-y-12">
    <section class="bg-white border-2 border-gray-200 rounded-3xl shadow-md p-6">
      <h2 class="text-2xl font-semibold text-blue-500 mb-2">O grze</h2>
      <p class="text-gray-700 leading-relaxed"> CKZIU Guessr to gra inspirowana <a href="https://geoguessr.com/"
                                                                                   class="underline">GeoGuessr</a>, w
        której Twoim zadaniem jest
        odgadnąć, gdzie na terenie naszej szkoły zostało wykonane zdjęcie. Zdobądź jak najwięcej punktów w pięciu
        rundach!</p>
      <RouterLink to="/gra"
                  class="inline-block mt-4 px-6 py-3 bg-blue-500 text-white font-medium shadow-md hover:shadow-xl rounded-full hover:bg-blue-600 transition">
        <div class="flex items-center justify-between gap-2">
          <GamepadIcon class="h-6 w-6"/>
          Rozpocznij grę
        </div>
      </RouterLink>
    </section>

    <section class="bg-white rounded-3xl shadow-md p-6 border-2 border-gray-200">
      <h2 class="text-2xl font-semibold text-blue-500 mb-2">Cel gry</h2>
      <p class="text-gray-700">Twoim zadaniem jest odgadnięcie, w jakim miejscu w CKZiU zostało zrobione zdjęcie.</p>
      <p class="text-gray-700">Masz 5 prób. Im bliżej zaznaczysz, tym więcej punktów zdobywasz!</p>
      <p class="text-gray-700">Nie potrzebujesz konta - <strong>kliknij i graj!</strong></p>
      <RouterLink to="/gra"
                  class="inline-block mt-4 px-6 py-3 bg-blue-500 text-white font-medium shadow-md hover:shadow-xl rounded-full hover:bg-blue-600 transition">
        <div class="flex items-center justify-between gap-2">
          <GamepadIcon class="h-6 w-6"/>
          Rozpocznij grę
        </div>
      </RouterLink>
    </section>

    <section id="o-ckziu" class="bg-white rounded-3xl shadow-md p-6 border-2 border-gray-200">
      <h3 class="text-2xl font-semibold text-blue-500 mb-2">Co to jest CKZiU?</h3>
      <p class="text-gray-700 leading-relaxed">CKZiU, czyli Centrum Kształcenia Zawodowego i Ustawicznego, to szkoła
        średnia oferująca edukację techniczną i
        zawodową w wielu kierunkach.</p>
      <p class="text-gray-700 leading-relaxed">Znajduje się w mieście Łódź i kształci uczniów w kierunkach takich jak
        informatyka, programista, analityk, weterynarz,
        logistyka i wiele innych.</p>
      <p class="text-gray-700 leading-relaxed">To właśnie w tej szkole wykonano wszystkie zdjęcia użyte w tej grze.</p>
      <a href="https://cez.lodz.pl/"
         class="inline-block mt-4 px-6 py-3 bg-amber-500 text-white font-medium shadow-md hover:shadow-lg rounded-full hover:bg-amber-600 transition">
        <div class="flex items-center justify-between gap-2">
          <LinkIcon class="h-6 w-6"/>
          Przejdź na stronę szkoły <i>cez.lodz.pl</i>
        </div>
      </a>
    </section>

    <section id="galeria" class="bg-white rounded-3xl shadow-md p-6 border-2 border-gray-200">
      <h2 class="text-2xl font-semibold text-blue-500 mb-2">Galeria przykładowych zdjęć</h2>
      <p class="text-gray-700 leading-relaxed">Poniżej kilka zdjęć z różnych miejsc w naszej szkole:</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
        <img :src="Galeria1" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
             alt="Zdjęcie 1" loading="lazy"/>
        <img :src="Galeria2" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
             alt="Zdjęcie 1" loading="lazy"/>
        <img :src="Galeria3" class="rounded-2xl shadow-sm hover:scale-105 transition h-full object-cover"
             alt="Zdjęcie 1" loading="lazy"/>
      </div>
    </section>


    <section id="ranking" class="bg-white rounded-3xl shadow-md p-6 text-center border-2 border-gray-200">
      <h2 class="text-2xl font-semibold text-blue-500 mb-4">Ranking najlepszych wyników</h2>
      <ul class="divide-y divide-gray-500">
        <li class="flex justify-between py-2 font-medium"><span>1. MODERR</span><span>23 000 pkt</span></li>
        <li class="flex justify-between py-2 font-medium"><span>2. XiKo</span><span>17 000 pkt</span></li>
        <li class="flex justify-between py-2 font-medium"><span>3. Dominika</span><span>15 000 pkt</span></li>
        <li class="flex justify-between py-2 font-medium"><span>4. Buła</span><span>10 000 pkt</span></li>
        <li class="flex justify-between py-2 font-medium"><span>5. Olgierd</span><span>5 300 pkt</span></li>
      </ul>
    </section>
  </main>


  <footer class="w-full bg-blue-50 rounded-t-3xl shadow-md p-6 text-center mt-6 border-2 border-gray-200">
    <p>CKZiU Guesser © 2025</p>
    <p>Stworzone przez pasjonata informatyki jako projekt edukacyjny.</p>
    <p>Nieoficjalna gra oparta o zdjęcia zrobione na terenie szkoły.</p>
  </footer>


</template>

