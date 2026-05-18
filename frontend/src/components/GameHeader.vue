<!--
  GameHeader.vue
  
  Header displayed during gameplay
  Shows game logo and timer for current round
  
  Props:
  - gameStarted: Boolean - whether game has started
  - roundEndTimestamp: Number - unix timestamp when round ends
  
  Events:
  - timer-end: emitted when countdown reaches zero
-->

<script setup>
import LogoIcon from '@/icons/LogoIcon.vue'
import GameTimer from '@/components/GameTimer.vue'

const emit = defineEmits(['timer-end'])

defineProps({
  gameStarted: {
    type: Boolean,
    default: false,
  },
  roundEndTimestamp: {
    type: Number,
    required: true,
  },
})

</script>

<template>
  <header class="h-14 flex flex-row select-none z-50">
    <!-- Left Section - Logo and Title -->
    <div class="h-12 w-1/3 bg-zinc-950">
      <RouterLink to="/" class="flex items-center flex-row mt-1 hover:opacity-80 transition-opacity">
        <LogoIcon class="h-10 w-10 ml-2" />
        <h1 class="text-white font-bold font-sans text-xl ml-1 font-poppins hover:underline">
          CKZiU Guessr
        </h1>
      </RouterLink>
    </div>

    <!-- Center Section - Timer -->
    <div class="flex-1 bg-zinc-900 h-16 rounded-b-xl flex items-center justify-center">
      <GameTimer v-if="gameStarted" :target-timestamp="roundEndTimestamp" @timer-end="emit('timer-end')" />
    </div>

    <!-- Right Section (Empty) -->
    <div class="h-12 w-1/3 bg-zinc-950" />
  </header>
</template>
