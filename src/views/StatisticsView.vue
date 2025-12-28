<template>
  <div class="min-h-screen bg-slate-900 text-white p-8">
    <div class="max-w-4xl mx-auto">
      <div class="flex items-center mb-12">
        <router-link to="/" class="mr-6 p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft :size="32" />
        </router-link>
        <h1 class="text-4xl font-bold text-blue-400">游戏统计</h1>
      </div>

      <div class="space-y-6">
        <div v-for="(data, id) in variantDisplayData" :key="id" 
             class="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex-1">
            <h3 class="text-xl font-bold mb-2">{{ data.name }}</h3>
            <p class="text-slate-400 text-sm">{{ data.description }}</p>
          </div>
          
          <div class="flex gap-8 items-center">
            <div class="text-center">
              <p class="text-slate-500 text-xs uppercase mb-1">胜 / 负</p>
              <p class="text-lg font-mono">
                <span class="text-green-400">{{ statsStore.stats[id]?.wins || 0 }}</span>
                <span class="text-slate-600 mx-1">/</span>
                <span class="text-red-400">{{ statsStore.stats[id]?.losses || 0 }}</span>
              </p>
            </div>
            
            <div class="text-center min-w-[80px]">
              <p class="text-slate-500 text-xs uppercase mb-1">最佳时间</p>
              <p class="text-lg font-mono text-yellow-400">
                {{ statsStore.stats[id]?.bestTime !== undefined && statsStore.stats[id]?.bestTime !== null ? statsStore.stats[id].bestTime + 's' : '--' }}
              </p>
            </div>

            <div class="text-center min-w-[60px]">
              <p class="text-slate-500 text-xs uppercase mb-1">胜率</p>
              <p class="text-lg font-mono">
                {{ calculateWinRate(id) }}%
              </p>
            </div>
          </div>
        </div>

        <div v-if="Object.keys(statsStore.stats).length === 0" class="text-center py-20 bg-slate-800/50 rounded-xl border border-dashed border-slate-700">
          <p class="text-slate-500">暂无比赛记录，快去开启一场挑战吧！</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next';
import { useStatsStore } from '../stores/stats';

const statsStore = useStatsStore();

const variantDisplayData: Record<string, { name: string, description: string }> = {
  classic: { name: '经典模式', description: '基础 8 邻居扫雷逻辑。' },
  liar: { name: '谎言模式', description: '数字可能是不准确的。' },
  double: { name: '双雷模式', description: '一个格子可能藏有两个雷。' },
  knight: { name: '骑士模式', description: '按照国际象棋马走日的位置探测雷。' },
  connected: { name: '连通模式', description: '所有地雷必须相互连接。' }
};

function calculateWinRate(id: string) {
  const s = statsStore.stats[id];
  if (!s || (s.wins + s.losses) === 0) return 0;
  return Math.round((s.wins / (s.wins + s.losses)) * 100);
}
</script>

