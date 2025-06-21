<script setup>
import GamepadIcon from "@/icons/GamepadIcon.vue";
</script>

<template>
  <RouterLink to="/gra"
              class="inline-block mt-4 px-6 py-3 bg-gradient-to-t from-blue-600 to-95% to-blue-500  text-white font-medium shadow-md hover:shadow-xl rounded-full hover:bg-blue-700 hover:from-blue-700 hover:to-blue-600 transition-all duration-500">
    <div class="flex items-center justify-between gap-2">
      <GamepadIcon class="h-6 w-6"/>
      Rozpocznij grę
    </div>
  </RouterLink>
</template>