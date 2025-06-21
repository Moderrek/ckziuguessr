<script setup>
import LinkIcon from "@/icons/LinkIcon.vue";
</script>

<template>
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
</template>