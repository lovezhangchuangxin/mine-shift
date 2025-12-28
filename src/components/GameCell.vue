<template>
  <div
    class="relative w-10 h-10 flex items-center justify-center border transition-all duration-200 cursor-pointer text-lg font-bold select-none"
    :class="cellClass" @click.left="handleClick" @click.right.prevent="$emit('flag')" @dblclick="$emit('chord')"
    @touchstart="handleTouchStart" @touchend="handleTouchEnd" @touchmove="handleTouchMove">
    <!-- 未揭开状态 -->
    <template v-if="cell.status === 'unrevealed'">
      <div
        class="w-full h-full bg-slate-700 hover:bg-slate-600 border-t-2 border-l-2 border-slate-600 border-b-2 border-r-2 border-slate-800 shadow-inner">
      </div>
    </template>

    <!-- 插旗状态 -->
    <template v-if="cell.status === 'flagged'">
      <div
        class="w-full h-full bg-slate-700 border-t-2 border-l-2 border-slate-600 border-b-2 border-r-2 border-slate-800 flex items-center justify-center">
        <Flag :size="20" class="text-red-500 animate__animated animate__bounceIn" fill="currentColor" />
      </div>
    </template>

    <!-- 已揭开状态 -->
    <template v-if="cell.status === 'revealed'">
      <div class="w-full h-full bg-slate-800 border-[0.5px] border-slate-700 flex items-center justify-center">
        <!-- 颜色变体特殊显示 -->
        <div v-if="cell.variantData?.redCount !== undefined || cell.variantData?.blueCount !== undefined"
          class="flex flex-col items-center justify-center scale-75 leading-none">
          <span v-if="cell.variantData.redCount > 0" class="text-red-500 font-black">
            {{ cell.variantData.redCount }}
          </span>
          <span v-if="cell.variantData.blueCount > 0" class="text-blue-500 font-black">
            {{ cell.variantData.blueCount }}
          </span>
          <span v-if="cell.variantData.redCount === 0 && cell.variantData.blueCount === 0" class="text-slate-600">
            0
          </span>
        </div>
        <!-- 普通数字显示 -->
        <span v-else-if="cell.neighborMines > 0" :class="numberClass(cell.neighborMines)">
          {{ cell.neighborMines }}
        </span>
      </div>
    </template>

    <!-- 踩雷爆炸状态 -->
    <template v-if="cell.status === 'exploded'">
      <div class="w-full h-full bg-red-600 flex items-center justify-center border border-red-500"
        :class="{ '!bg-blue-600 !border-blue-500': cell.variantData?.mineColor === 'blue' }">
        <Bomb v-if="cell.variantData?.isCore !== false" :size="24"
          class="text-white animate__animated animate__pulse animate__infinite" />
        <Zap v-else :size="20" class="text-yellow-200 animate__animated animate__flash animate__infinite" />
      </div>
    </template>

    <!-- 标记错误状态 -->
    <template v-if="cell.status === 'wrong-flag'">
      <div
        class="w-full h-full bg-slate-800 border-[0.5px] border-slate-700 flex items-center justify-center opacity-50">
        <X :size="24" class="text-red-400" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { CellData } from '../types/game';
import { Flag, Bomb, X, Zap } from 'lucide-vue-next';

const props = defineProps<{
  cell: CellData
}>();

const emit = defineEmits(['reveal', 'flag', 'chord']);

const longPressTimer = ref<any>(null);
const isLongPress = ref(false);
const touchStartTime = ref(0);
const lastTapTime = ref(0);

const cellClass = computed(() => {
  return {
    'scale-95': props.cell.status === 'revealed' || props.cell.status === 'exploded',
  };
});

function handleClick() {
  // 防止在长按后触发点击
  if (isLongPress.value) {
    isLongPress.value = false;
    return;
  }
  emit('reveal');
}

function handleTouchStart(_e: TouchEvent) {
  // _e.preventDefault(); // 谨慎使用，可能会阻止滚动
  isLongPress.value = false;
  touchStartTime.value = Date.now();

  // 处理双击 (Chording)
  const now = Date.now();
  if (now - lastTapTime.value < 300 && lastTapTime.value !== 0) {
    emit('chord');
    lastTapTime.value = 0;
    if (longPressTimer.value) clearTimeout(longPressTimer.value);
    return;
  }
  lastTapTime.value = now;

  // 设置长按定时器 (500ms)
  longPressTimer.value = setTimeout(() => {
    isLongPress.value = true;
    emit('flag');
    // 震动反馈
    if (window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
  }, 500);
}

function handleTouchEnd(e: TouchEvent) {
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
    longPressTimer.value = null;
  }

  if (isLongPress.value) {
    e.preventDefault(); // 防止触发 click
    isLongPress.value = false;
  }
}

function handleTouchMove() {
  // 如果手指移动，取消长按
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
    longPressTimer.value = null;
  }
}

function numberClass(num: number) {
  const colors = [
    '',
    'text-blue-400',
    'text-green-400',
    'text-red-400',
    'text-purple-400',
    'text-yellow-400',
    'text-cyan-400',
    'text-orange-400',
    'text-gray-400'
  ];
  return colors[num] || 'text-white';
}
</script>

<style scoped>
.relative {
  -webkit-tap-highlight-color: transparent;
}
</style>
