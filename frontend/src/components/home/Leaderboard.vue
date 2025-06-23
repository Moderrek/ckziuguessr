<script lang="ts" setup>
import {onBeforeUnmount, onMounted, ref} from "vue";
import axios from "axios";
import {API_URL} from "@/constants";

const props = defineProps({
  refresh: {
    type: Boolean,
    required: false,
    default: false
  }
});

type LeaderboardEntry = {
  nickname: string;
  score: number;
}

const entries = ref<LeaderboardEntry[]>([]);
const refreshInterval = ref(null);

async function fetchLeaderboard() {
  const response = await axios.get(`${API_URL}/api/leaderboard`);
  if (!Array.isArray(response.data)) {
    console.error("Received invalid leaderboard");
    return;
  }
  entries.value = response.data;
}

onMounted(async () => {
  await fetchLeaderboard();
  if (props.refresh) {
    refreshInterval.value = setInterval(fetchLeaderboard, 1000 * 60);
  }
});

onBeforeUnmount(() => {
  if (refreshInterval.value) {
    clearInterval(refreshInterval.value);
  }
});


</script>

<template>
  <h2 class="text-2xl font-semibold text-blue-500 mb-4">Ranking najlepszych wyników</h2>
  <ul class="divide-y divide-gray-500">
    <li v-for="(entry, index) in entries" class="flex justify-between py-2 font-medium">
      <span>{{ index + 1 }}. {{ entry.nickname }}</span><span>{{ entry.score }} pkt</span>
    </li>
  </ul>
</template>