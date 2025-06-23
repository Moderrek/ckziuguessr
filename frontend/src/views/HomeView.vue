<script setup>
import Leaderboard from "@/components/home/Leaderboard.vue";
import AboutGame from "@/components/home/AboutGame.vue";
import GameGoal from "@/components/home/GameGoal.vue";
import AboutCKZiU from "@/components/home/AboutCKZiU.vue";
import HomeGallery from "@/components/home/HomeGallery.vue";
import HomeBackground from "@/components/home/HomeBackground.vue";
import LogoIcon from "@/icons/LogoIcon.vue";
import Header from "@/components/Header.vue";
</script>

<template>
  <HomeBackground/>

  <Header/>
  <header class="bg-white shadow-md rounded-b-3xl px-6 py-4 max-w-4xl mx-auto border-2 border-t-0 border-gray-200">
    <h1 class="text-4xl font-bold text-center text-blue-600 flex flex-row gap-2">
      <LogoIcon class="w-10 h-10"/>
      CKZiU Guessr
    </h1>
    <p class="text-center text-gray-500 mt-1">Zgadnij miejsce na terenie szkoły</p>
  </header>

  <main class="home-main">
    <section id="o-grze" class="home-section">
      <AboutGame/>
    </section>

    <section id="cel-gry" class="home-section">
      <GameGoal/>
    </section>

    <section id="o-ckziu" class="home-section">
      <AboutCKZiU/>
    </section>

    <section id="galeria" class="home-section">
      <HomeGallery/>
    </section>

    <section id="ranking" class="home-section text-center">
      <Leaderboard/>
    </section>
  </main>

  <footer class="w-full bg-blue-50 rounded-t-3xl shadow-md p-6 text-center mt-6 border-2 border-gray-200">
    <p>CKZiU Guesser © 2025</p>
    <p>Stworzone przez <a href="https://github.com/Moderrek" target="_blank" class="underline">Tymona Woźniaka</a>
      (ucznia CKZiU) jako projekt edukacyjny.</p>
    <p>Nieoficjalna gra oparta o zdjęcia zrobione na terenie szkoły.</p>
  </footer>
</template>

<style lang="postcss" scoped>
.home-section {
  @apply bg-white rounded-3xl shadow-md p-6 border-2 border-gray-200;
}

.home-main {
  @apply max-w-4xl mx-auto p-6 space-y-12;
}
</style>
