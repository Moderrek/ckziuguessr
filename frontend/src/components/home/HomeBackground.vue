<script setup>
import Background from "@/assets/background.webp";
</script>

<template>
  <div class="fixed top-0 left-0 h-screen w-screen -z-10">
    <img :src="Background" class="w-full h-full -z-10 object-cover" alt="Zdjęcie szkoły w tle" loading="lazy">
  </div>
</template>