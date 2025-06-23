<script setup>
defineProps({
  loading: {type: Boolean, default: true},
});
</script>

<template>
  <div v-if="loading" class="spinner"></div>
</template>

<style scoped>
.spinner {
  border: 4px solid #ccc;
  border-top-color: #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>