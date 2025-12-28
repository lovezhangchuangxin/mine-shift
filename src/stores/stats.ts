import { defineStore } from 'pinia';
import { ref } from 'vue';
import { load } from '@tauri-apps/plugin-store';

export interface VariantStats {
  wins: number;
  losses: number;
  bestTime: number | null;
}

export const useStatsStore = defineStore('stats', () => {
  const stats = ref<Record<string, VariantStats>>({});
  const storePromise = load('stats.json', { autoSave: true, defaults: {} });

  async function loadStats() {
    const store = await storePromise;
    const saved = await store.get<Record<string, VariantStats>>('game-stats');
    if (saved) {
      stats.value = saved;
    }
  }

  async function recordGame(variantId: string, win: boolean, time: number) {
    if (!stats.value[variantId]) {
      stats.value[variantId] = { wins: 0, losses: 0, bestTime: null };
    }

    const s = stats.value[variantId];
    if (win) {
      s.wins++;
      if (s.bestTime === null || time < s.bestTime) {
        s.bestTime = time;
      }
    } else {
      s.losses++;
    }

    const store = await storePromise;
    await store.set('game-stats', stats.value);
  }

  return {
    stats,
    loadStats,
    recordGame
  };
});

