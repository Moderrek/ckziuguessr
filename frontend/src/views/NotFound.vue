<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center p-4">
    <h1 class="text-5xl font-bold text-red-500 mb-4">404</h1>
    <p class="text-xl text-gray-600 mb-6">Nie znaleziono takiej strony.</p>
    <RouterLink
        to="/"
        class="text-blue-600 hover:underline font-medium"
    >
      Wróć na stronę główną
    </RouterLink>
  </div>
</template>