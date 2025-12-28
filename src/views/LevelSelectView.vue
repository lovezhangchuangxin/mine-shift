<template>
  <div class="min-h-screen bg-slate-900 text-white p-8">
    <div class="max-w-6xl mx-auto">
      <div class="flex items-center mb-12">
        <router-link to="/" class="mr-6 p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft :size="32" />
        </router-link>
        <h1 class="text-4xl font-bold">选择变体模式</h1>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="variant in variants" 
          :key="variant.id"
          @click="selectVariant(variant.id)"
          class="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 cursor-pointer transition-all group"
        >
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-xl font-bold group-hover:text-blue-400 transition-colors">{{ variant.name }}</h3>
            <div v-if="variant.locked" class="text-slate-500">
              <Lock :size="20" />
            </div>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed">{{ variant.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronLeft, Lock } from 'lucide-vue-next';

const router = useRouter();

const variants = ref([
  { id: 'classic', name: '经典模式', description: '最基础的扫雷规则，揭开所有非雷方块即获胜。', locked: false },
  { id: 'liar', name: '谎言模式', description: '网格中某些数字是错误的（实际数值 +/- 1）。你需要通过逻辑推理找出真相。', locked: false },
  { id: 'double', name: '双雷模式', description: '每个方块可能包含 0、1 或 2 个地雷。数字显示的是周围方块中地雷的总颗数。', locked: false },
  { id: 'knight', name: '骑士模式', description: '数字表示在该位置呈“马走日”距离（国际象棋骑士移动路径）的 8 个位置上的地雷总数。', locked: false },
  { id: 'connected', name: '连通模式', description: '所有的地雷必须在水平或垂直方向上连成一个整体。', locked: false },
]);

function selectVariant(id: string) {
  router.push(`/play/${id}`);
}
</script>

