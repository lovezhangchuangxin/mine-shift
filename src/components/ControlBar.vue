<template>
  <div class="flex items-center justify-between bg-slate-800 p-4 rounded-xl border border-slate-700 w-full mb-6">
    <!-- 雷数统计 -->
    <div class="flex items-center space-x-3 bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 min-w-[100px]">
      <Flag :size="20" class="text-red-500" />
      <span class="text-2xl font-mono text-red-500">{{ formattedMines }}</span>
    </div>

    <!-- 中间笑脸/重开按钮 -->
    <button 
      @click="$emit('reset')"
      class="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all active:scale-95 border border-slate-600"
    >
      <component :is="statusIcon" :size="32" :class="statusIconClass" />
    </button>

    <!-- 计时器 -->
    <div class="flex items-center space-x-3 bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 min-w-[100px]">
      <Clock :size="20" class="text-blue-400" />
      <span class="text-2xl font-mono text-blue-400">{{ formattedTime }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Flag, Clock, Smile, Frown, Trophy, RefreshCw } from 'lucide-vue-next';
import { GameStatus } from '../types/game';

const props = defineProps<{
  status: GameStatus;
  mines: number;
  time: number;
}>();

defineEmits(['reset']);

const formattedMines = computed(() => props.mines.toString().padStart(3, '0'));
const formattedTime = computed(() => props.time.toString().padStart(3, '0'));

const statusIcon = computed(() => {
  switch (props.status) {
    case 'playing': return Smile;
    case 'won': return Trophy;
    case 'lost': return Frown;
    default: return RefreshCw;
  }
});

const statusIconClass = computed(() => {
  switch (props.status) {
    case 'won': return 'text-yellow-400';
    case 'lost': return 'text-red-400';
    default: return 'text-white';
  }
});
</script>

