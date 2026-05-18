<script setup>
/**
 * LeaderboardView.vue
 * Displays the game leaderboard with top scores and instructions
 * 
 * Features:
 * - Real-time leaderboard with live updates
 * - Instructions on how to submit scores
 * - Visual guide showing end game UI
 */

import Leaderboard from "@/components/home/Leaderboard.vue"
import Header from "@/components/Header.vue"
import KoniecGry from "@/assets/koniec-gry.webp"
</script>

<template>
    <!-- Page Header -->
    <Header />

    <!-- Main Content -->
    <section class="max-w-3xl mx-auto px-6 py-12 text-gray-800">
        <!-- Page Title -->
        <h1 class="text-4xl font-bold text-blue-600 text-center mb-2">
            Tablica wyników
        </h1>
        <h3 class="text-sm font-semibold text-gray-500 text-center mb-4">
            Najlepsze wyniki z gry
        </h3>

        <!-- Leaderboard Section -->
        <div class="mt-8">
            <Leaderboard :refresh="true" />
        </div>

        <!-- Live Update Indicator -->
        <p class="text-sm text-gray-500">
            <span class="inline-block size-2 rounded-full bg-green-400 animate-pulse ml-1 mr-1" />
            Wyniki z tablicy wyników są aktualizowane na bieżąco
        </p>

        <!-- Instructions Section -->
        <div class="mt-12">
            <h4 class="font-semibold text-xl mb-4">
                Jak zapisać się w tablicy wyników?
            </h4>
            <p class="text-lg text-gray-700 mb-6">
                Aby zapisać się w tablicy wyników musisz:
            </p>
            <ol class="list-decimal list-inside space-y-2 text-gray-700 mb-6">
                <li>Zagrać w grę CKZiU Guessr</li>
                <li>Po zakończeniu gry podać swoją nazwę</li>
                <li>Zapisać wynik przyciskiem &quot;Zapisz&quot;</li>
            </ol>
            <p class="text-sm text-red-600 font-medium">
                ⚠️ Bez zapisania nazwy wynik gry się nie zapisze!
            </p>
        </div>

        <!-- Visual Guide -->
        <div class="mt-8">
            <p class="text-sm text-gray-500 mb-4">
                Tak wygląda ekran do zapisania wyniku:
            </p>
            <div class="flex items-center justify-center w-full">
                <img :src="KoniecGry" alt="Ekran do zapisania wyniku gry - widok na końcu rozgrywki"
                    class="rounded shadow-lg max-w-full h-auto" />
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Component-specific styles can be added here */
</style>
