<script setup>

</script>

<template>
  <header class="h-12 w-full bg-white flex flex-row justify-between items-center border-b border-gray-200">
    <nav class="ml-4 flex flex-row space-x-4" aria-label="Główna nawigacja">
      <RouterLink class="router-link" to="/">Strona główna</RouterLink>
      <RouterLink class="router-link" to="/gra">Zagraj</RouterLink>
      <RouterLink class="router-link" to="/ckziu">CKZiU</RouterLink>
      <RouterLink class="router-link" to="/leaderboard">Tablica wyników</RouterLink>
<!--      <RouterLink class="router-link" to="/devlog">Jak stworzono grę?</RouterLink>-->
<!--      <RouterLink class="router-link" to="/kontakt">Kontakt</RouterLink>-->
    </nav>
  </header>
</template>

<style lang="postcss" scoped>
.router-link {
  @apply px-3 py-1 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-100 transition-colors duration-200;
}

.router-link-active {
  @apply text-blue-600 font-semibold bg-blue-50;
}
</style>