<template>
  <div class="min-h-screen bg-slate-900 text-white p-4 md:p-8">
    <div class="max-w-2xl mx-auto">
      <div class="flex items-center mb-8 md:mb-12">
        <router-link to="/" class="mr-4 md:mr-6 p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft :size="24" class="md:w-8 md:h-8" />
        </router-link>
        <h1 class="text-2xl md:text-4xl font-bold text-blue-400">游戏设置</h1>
      </div>

      <div class="space-y-8 md:space-y-12">
        <!-- 难度设置 -->
        <section>
          <div class="flex items-center mb-6 text-xl font-semibold border-b border-slate-800 pb-2">
            <Gamepad2 class="mr-3 text-blue-400" />
            <span>默认难度 (经典/变体通用)</span>
          </div>
          
          <div class="grid grid-cols-1 gap-8">
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <label class="text-slate-400">棋盘宽度 (8-30)</label>
                <span class="text-blue-400 font-mono text-xl">{{ localDifficulty.width }}</span>
              </div>
              <input type="range" min="8" max="30" v-model.number="localDifficulty.width" 
                     class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500">
            </div>

            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <label class="text-slate-400">棋盘高度 (8-24)</label>
                <span class="text-blue-400 font-mono text-xl">{{ localDifficulty.height }}</span>
              </div>
              <input type="range" min="8" max="24" v-model.number="localDifficulty.height" 
                     class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500">
            </div>

            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <label class="text-slate-400">地雷数量</label>
                <span class="text-red-400 font-mono text-xl">{{ localDifficulty.mines }}</span>
              </div>
              <input type="range" min="1" :max="Math.floor(localDifficulty.width * localDifficulty.height * 0.5)" 
                     v-model.number="localDifficulty.mines" 
                     class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500">
              <p class="text-xs text-slate-500 text-right">注：雷数上限为格数的 50%</p>
            </div>
          </div>
        </section>

        <!-- 声音设置 -->
        <section>
          <div class="flex items-center mb-6 text-xl font-semibold border-b border-slate-800 pb-2">
            <Volume2 class="mr-3 text-blue-400" />
            <span>音量设置</span>
          </div>
          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <label class="text-slate-400">主音量</label>
              <span class="text-blue-400 font-mono text-xl">{{ settingsStore.volume }}%</span>
            </div>
            <input type="range" min="0" max="100" :value="settingsStore.volume" 
                   @input="(e) => settingsStore.updateVolume(parseInt((e.target as HTMLInputElement).value))"
                   class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500">
          </div>
        </section>

        <!-- 主题设置 -->
        <section>
          <div class="flex items-center mb-6 text-xl font-semibold border-b border-slate-800 pb-2">
            <Palette class="mr-3 text-blue-400" />
            <span>视觉主题</span>
          </div>
          <div class="grid grid-cols-3 gap-4">
            <button 
              v-for="t in ['default', 'retro', 'modern']" 
              :key="t"
              @click="settingsStore.updateTheme(t)"
              :class="[
                'py-3 rounded-lg border-2 transition-all capitalize',
                settingsStore.theme === t ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-800 bg-slate-800/50 text-slate-500 hover:border-slate-700'
              ]"
            >
              {{ t }}
            </button>
          </div>
        </section>

        <div class="pt-8 flex justify-center">
          <button @click="saveDifficulty" 
                  class="px-12 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-500/20">
            应用难度修改
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { ChevronLeft, Gamepad2, Volume2, Palette } from 'lucide-vue-next';
import { useSettingsStore } from '../stores/settings';

const settingsStore = useSettingsStore();

const localDifficulty = reactive({
  width: settingsStore.difficulty.width,
  height: settingsStore.difficulty.height,
  mines: settingsStore.difficulty.mines
});

// 监听宽度或高度变化，确保雷数不超限
watch([() => localDifficulty.width, () => localDifficulty.height], () => {
  const maxMines = Math.floor(localDifficulty.width * localDifficulty.height * 0.5);
  if (localDifficulty.mines > maxMines) {
    localDifficulty.mines = maxMines;
  }
});

function saveDifficulty() {
  settingsStore.updateDifficulty({
    width: localDifficulty.width,
    height: localDifficulty.height,
    mines: localDifficulty.mines
  });
  alert('设置已保存！');
}
</script>

