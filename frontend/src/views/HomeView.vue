<script setup>
/**
 * HomeView.vue
 * Main landing page of CKZiU Guessr
 *
 * Features:
 * - Hero section with game introduction
 * - Game rules and objectives
 * - Information about CKZiU school
 * - Photo gallery
 * - Live leaderboard
 * - Call-to-action button
 */

// Page Components
import Header from "@/components/Header.vue"

// Home Sections
import HomeBackground from "@/components/home/HomeBackground.vue"
import AboutGame from "@/components/home/AboutGame.vue"
import GameGoal from "@/components/home/GameGoal.vue"
import AboutCKZiU from "@/components/home/AboutCKZiU.vue"
import HomeGallery from "@/components/home/HomeGallery.vue"
import Leaderboard from "@/components/home/Leaderboard.vue"

// Icons
import LogoIcon from "@/icons/LogoIcon.vue"
</script>

<template>
    <!-- Page Background -->
    <HomeBackground />

    <!-- Top Navigation -->
    <Header />

    <!-- Hero Section -->
    <header class="bg-white shadow-md rounded-b-3xl px-6 py-4 max-w-4xl mx-auto border-2 border-t-0 border-gray-200">
        <h1 class="text-4xl font-bold text-center text-blue-600 flex flex-row gap-2 items-center justify-center">
            <LogoIcon class="w-10 h-10" alt="CKZiU Guessr logo" />
            CKZiU Guessr
        </h1>
        <p class="text-center text-gray-500 mt-1">
            Zgadnij miejsce na terenie szkoły
        </p>
    </header>

    <!-- Main Content Sections -->
    <main class="home-main">
        <!-- About Game Section -->
        <section id="o-grze" class="home-section">
            <AboutGame />
        </section>

        <!-- Game Goal Section -->
        <section id="cel-gry" class="home-section">
            <GameGoal />
        </section>

        <!-- About CKZiU Section -->
        <section id="o-ckziu" class="home-section">
            <AboutCKZiU />
        </section>

        <!-- Gallery Section -->
        <section id="galeria" class="home-section">
            <HomeGallery />
        </section>

        <!-- Leaderboard Section -->
        <section id="ranking" class="home-section text-center">
            <Leaderboard />
        </section>
    </main>

    <!-- Footer -->
    <footer class="w-full bg-blue-50 rounded-t-3xl shadow-md p-6 text-center mt-6 border-2 border-gray-200">
        <p class="font-semibold">CKZiU Guessr © 2025</p>
        <p class="mt-2">
            Stworzone przez
            <a href="https://github.com/Moderrek" target="_blank" rel="noopener noreferrer"
                class="text-blue-600 underline hover:text-blue-800 transition-colors">
                Tymona Woźniaka
            </a>
            (ucznia CKZiU) jako projekt edukacyjny.
        </p>
        <p class="text-sm text-gray-600 mt-2">
            Nieoficjalna gra oparta o zdjęcia zrobione na terenie szkoły.
        </p>
    </footer>
</template>

<style lang="postcss" scoped>
/* Section Styling */
.home-section {
    @apply bg-white rounded-3xl shadow-md p-6 border-2 border-gray-200;
}

/* Main Container */
.home-main {
    @apply max-w-4xl mx-auto p-6 space-y-12;
}
</style>
