<template>
  <div class="min-h-screen bg-slate-900 text-white p-4 md:p-8">
    <div class="max-w-6xl mx-auto">
      <div class="flex items-center mb-8 md:mb-12">
        <router-link to="/" class="mr-4 md:mr-6 p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft :size="24" class="md:w-8 md:h-8" />
        </router-link>
        <h1 class="text-2xl md:text-4xl font-bold">选择变体模式</h1>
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
  { id: 'classic', name: '经典模式', description: '基础 8 邻居扫雷逻辑。', locked: false },
  { id: 'liar', name: '谎言模式', description: '网格中某些数字是错误的（实际数值 +/- 1）。', locked: false },
  { id: 'double', name: '双雷模式', description: '一个格子可能藏有两个雷。', locked: false },
  { id: 'knight', name: '骑士模式', description: '按照国际象棋马走日的位置探测雷。', locked: false },
  { id: 'connected', name: '连通模式', description: '所有的地雷必须相互连接。', locked: false },
  { id: 'isolated', name: '孤岛模式', description: '任何两个地雷都不能相邻。', locked: false },
  { id: 'line', name: '行列模式', description: '数字表示该行与该列中地雷的总数。', locked: false },
  { id: 'sight', name: '视距模式', description: '数字表示向四个方向看去直到遇到雷为止的空地数。', locked: false },
  { id: 'hex', name: '六边形模式', description: '六边形网格逻辑（6 邻居）。', locked: false },
  { id: 'area', name: '区域模式', description: '不规则区域内的地雷总数提示。', locked: false },
  { id: 'ghost', name: '幽灵模式', description: '数字提示会随点击而发生闪烁和偏移。', locked: false },
  { id: 'colored', name: '颜色变体', description: '红蓝双色雷，数字仅提示对应颜色雷数。', locked: false },
  { id: 'triad', name: '三元模式', description: '三角形网格，挑战 12 邻居逻辑。', locked: false },
  { id: 'chain', name: '连锁反应', description: '核心雷与子雷机制，识破伪装的提示。', locked: false },
]);

function selectVariant(id: string) {
  router.push(`/play/${id}`);
}
</script>

