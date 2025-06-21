<script lang="ts" setup>
import {onMounted, ref} from "vue";
import axios from "axios";
import {API_URL} from "@/constants";

type LeaderboardEntry = {
  nickname: string;
  score: number;
}

const entries = ref<LeaderboardEntry[]>([]);

onMounted(async () => {
  try {
    const response = await axios.get(`${API_URL}/api/leaderboard`);
    if (!Array.isArray(response.data)) {
      console.error("Received invalid leaderboard");
      return;
    }
    entries.value = response.data;
  } catch (error) {
    console.error("Failed to fetch leaderboard", error);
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