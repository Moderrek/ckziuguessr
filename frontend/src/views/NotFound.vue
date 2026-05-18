<script setup>
// 404 Not Found Page
// Displayed when user navigates to non-existent route

import { onMounted } from 'vue'

// Log 404 errors for debugging (optional: send to backend for monitoring)
onMounted(() => {
    console.warn('404 - Page not found:', window.location.pathname)
})
</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <!-- Error Code -->
        <h1 class="text-6xl font-bold text-red-500 mb-4">404</h1>

        <!-- Error Message -->
        <p class="text-xl text-gray-600 mb-8">
            Nie znaleziono takiej strony.
        </p>

        <!-- Back to Home Link -->
        <RouterLink
            to="/"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
            Wróć na stronę główną
        </RouterLink>
    </div>
</template>

<style scoped>
/* Additional styling can be added here if needed */
</style>