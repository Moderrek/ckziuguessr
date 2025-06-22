<script setup>
import {onBeforeUnmount, onMounted, ref, watch} from "vue";
import ClockIcon from "@/icons/ClockIcon.vue";

const props = defineProps({
  targetTimestamp: {
    type: Number,
    required: true,
  }
});

const emit = defineEmits(['timerEnd']);

const secondsLeft = ref(0);
const timerInterval = ref(null);

watch(() => props.targetTimestamp, () => {
  updateSecondsLeft();
  if (timerInterval.value) clearInterval(timerInterval.value);
  timerInterval.value = setInterval(updateSecondsLeft, 1000);
})

function updateSecondsLeft() {
  const now = Date.now();

  const diff = Math.max(0, Math.floor((props.targetTimestamp - now) / 1000));
  secondsLeft.value = diff;

  if (diff <= 0 && timerInterval.value) {
    clearInterval(timerInterval.value);
    timerInterval.value = null;
    emit('timerEnd', {});
  }
}

onMounted(() => {
  updateSecondsLeft();
  timerInterval.value = setInterval(() => {
    updateSecondsLeft();
  }, 1000);
});

onBeforeUnmount(() => {
  if (timerInterval.value)
    clearInterval(timerInterval.value);
});
</script>

<template>
  <div class="h-12 w-12 relative flex items-center justify-center">
    <ClockIcon class="h-12 w-12 text-white absolute top-0"/>
    <span class="absolute top-2 text-white font-bold text-xl transition-all duration-200 animate-pulse">{{ secondsLeft }}</span>
  </div>
</template>