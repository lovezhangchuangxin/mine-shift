<template>
  <div class="h-screen bg-slate-900 text-white flex flex-col p-4 md:p-8 overflow-hidden">
    <!-- 顶部返回与标题 (固定在顶部) -->
    <div class="max-w-4xl w-full mx-auto flex justify-between items-center mb-4">
      <router-link to="/levels" class="flex items-center text-slate-400 hover:text-white transition-colors">
        <ChevronLeft :size="20" class="md:w-6 md:h-6" />
        <span class="text-sm md:text-base">返回</span>
      </router-link>
      <h2 class="text-xl md:text-2xl font-bold text-blue-400 truncate px-2">{{ variantTitle }}</h2>
      <div class="w-12 md:w-24"></div> <!-- 占位平衡 -->
    </div>

    <!-- 游戏核心区域 (垂直居中并向上偏移) -->
    <div class="flex-1 flex flex-col items-center justify-center overflow-auto pb-[10vh]">
      <div class="max-w-4xl w-full flex flex-col items-center">
        <!-- 游戏控制栏 -->
        <ControlBar 
          :status="gameStore.status" 
          :mines="gameStore.remainingMines" 
          :time="gameStore.timer"
          @reset="restart"
        />

        <!-- 游戏主棋盘 -->
        <div class="relative">
          <GameBoard 
            :grid="gameStore.grid"
            @reveal="gameStore.handleReveal"
            @flag="gameStore.handleFlag"
            @chord="gameStore.handleChording"
          />

          <!-- 遮罩层 (胜利/失败) -->
          <transition name="fade">
            <div v-if="gameStore.status === 'won' || gameStore.status === 'lost'" 
                 class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm rounded-xl flex items-center justify-center z-10">
              <div class="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl text-center animate__animated animate__zoomIn">
                <h3 class="text-4xl font-bold mb-4" :class="gameStore.status === 'won' ? 'text-yellow-400' : 'text-red-400'">
                  {{ gameStore.status === 'won' ? '任务完成!' : '任务失败' }}
                </h3>
                <p class="text-slate-400 mb-6">用时: {{ gameStore.timer }} 秒</p>
                <button 
                  @click="restart"
                  class="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition-all active:scale-95"
                >
                  再试一次
                </button>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ChevronLeft } from 'lucide-vue-next';
import { useGameStore } from '../stores/game';
import { useSettingsStore } from '../stores/settings';
import { useStatsStore } from '../stores/stats';
import ControlBar from '../components/ControlBar.vue';
import GameBoard from '../components/GameBoard.vue';
import confetti from 'canvas-confetti';

const route = useRoute();
const gameStore = useGameStore();
const settingsStore = useSettingsStore();
const statsStore = useStatsStore();

const variantId = computed(() => route.params.variant as string);

const variantTitle = computed(() => {
  const titles: Record<string, string> = {
    classic: '经典模式',
    liar: '谎言模式',
    double: '双雷模式',
    knight: '骑士模式',
    connected: '连通模式',
    isolated: '孤岛模式',
    line: '行列模式',
    sight: '视距模式',
    hex: '六边形模式',
    area: '区域模式',
    ghost: '幽灵模式',
    colored: '颜色变体',
    triad: '三元模式',
    chain: '连锁反应'
  };
  return titles[variantId.value] || '未知模式';
});

function restart() {
  gameStore.initGame(variantId.value, settingsStore.difficulty);
}

// 胜利撒花与记录统计
watch(() => gameStore.status, (newStatus) => {
  if (newStatus === 'won') {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    });
    statsStore.recordGame(variantId.value, true, gameStore.timer);
  } else if (newStatus === 'lost') {
    statsStore.recordGame(variantId.value, false, gameStore.timer);
  }
});

onMounted(() => {
  restart();
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

