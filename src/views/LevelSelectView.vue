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
  { id: 'classic', name: '经典模式', description: '基础 8 邻居扫雷逻辑。', locked: false },
  { id: 'liar', name: '谎言模式', description: '数字可能是不准确的。', locked: false },
  { id: 'double', name: '双雷模式', description: '一个格子可能藏有两个雷。', locked: false },
  { id: 'knight', name: '骑士模式', description: '按照国际象棋马走日的位置探测雷。', locked: false },
  { id: 'connected', name: '连通模式', description: '所有地雷必须相互连接。', locked: false },
  // ... 其他变体占位
]);

function selectVariant(id: string) {
  router.push(`/play/${id}`);
}
</script>

