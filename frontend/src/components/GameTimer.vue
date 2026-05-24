<script setup>
import {onBeforeUnmount, onMounted, ref, watch} from "vue";
import ClockIcon from "@/icons/ClockIcon.vue";

const props = defineProps({
  targetTimestamp: {
    type: Number,
    required: true,
  }
});

const emit = defineEmits(['timer-end']);

const secondsLeft = ref(0);
const timerInterval = ref(null);
const hasEmittedEnd = ref(false);

function clearTimer() {
  if (timerInterval.value) {
    clearInterval(timerInterval.value);
    timerInterval.value = null;
  }
}

function finishTimer() {
  if (hasEmittedEnd.value) return;
  hasEmittedEnd.value = true;
  clearTimer();
  emit('timer-end');
}

watch(() => props.targetTimestamp, () => {
  hasEmittedEnd.value = false;
  updateSecondsLeft();
  clearTimer();
  timerInterval.value = setInterval(updateSecondsLeft, 1000);
}, { immediate: true })

function updateSecondsLeft() {
  const now = Date.now();

  const diff = Math.max(0, Math.floor((props.targetTimestamp - now) / 1000));
  secondsLeft.value = diff;

  if (diff <= 0) {
    finishTimer();
  }
}

onMounted(() => {
  updateSecondsLeft();
});

onBeforeUnmount(() => {
  clearTimer();
});
</script>

<template>
  <div class="h-12 w-12 relative flex items-center justify-center">
    <ClockIcon class="h-12 w-12 text-white absolute top-0"/>
    <span class="absolute top-2 text-white font-bold text-xl transition-all duration-200 animate-pulse">{{ secondsLeft }}</span>
  </div>
</template>