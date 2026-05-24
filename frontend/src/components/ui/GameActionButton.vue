<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  fullWidth: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
})

const variantClasses = {
  primary: 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800',
  success: 'bg-green-600 hover:bg-green-700 disabled:bg-green-800',
  gradientSuccess: 'bg-gradient-to-b from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-green-500 disabled:to-green-600 shadow-md hover:shadow-xl',
  outline: 'border border-gray-500 hover:bg-gray-700',
}

const sizeClasses = {
  sm: 'px-3 py-2 text-sm rounded-lg',
  md: 'px-4 py-3 text-base rounded-lg',
  lg: 'px-6 py-3 text-lg rounded-full',
}

const buttonClasses = computed(() => {
  const base = 'font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:cursor-not-allowed'
  const width = props.fullWidth ? 'w-full' : 'w-auto'
  return [base, variantClasses[props.variant] ?? variantClasses.primary, sizeClasses[props.size] ?? sizeClasses.md, width].join(' ')
})
</script>

<template>
  <button :type="type" :disabled="disabled" :class="buttonClasses">
    <span v-if="$slots.icon" class="shrink-0">
      <slot name="icon" />
    </span>
    <span class="truncate">
      <slot />
    </span>
  </button>
</template>
