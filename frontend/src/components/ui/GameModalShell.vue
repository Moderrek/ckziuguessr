<script setup>
import { computed } from 'vue'

const props = defineProps({
  width: {
    type: String,
    default: 'max-w-lg md:max-w-xl',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const shellClasses = computed(() => {
  const base = 'bg-white shadow-2xl w-full rounded-2xl md:rounded-3xl border-4 border-blue-100 text-gray-800 animate-fade-in mx-2 md:mx-4 max-h-[90vh] overflow-y-auto'
  const spacing = props.compact ? 'p-3 md:p-6 space-y-3 md:space-y-4' : 'p-4 md:p-8 space-y-4 md:space-y-6'
  return [base, props.width, spacing].join(' ')
})
</script>

<template>
  <div :class="shellClasses">
    <slot />
  </div>
</template>
