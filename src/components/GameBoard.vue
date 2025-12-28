<template>
  <div class="w-full overflow-x-auto pb-4 flex justify-center">
    <div class="inline-block p-4 bg-slate-850 rounded-xl shadow-2xl border border-slate-700">
      <div 
        v-if="grid.length > 0"
        class="grid gap-0 select-none touch-none" 
        :style="{ 
          gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))`,
          width: 'fit-content'
        }"
      >
      <template v-for="(row, y) in grid" :key="y">
        <GameCell 
          v-for="(cell, x) in row" 
          :key="`${x}-${y}`" 
          :cell="cell"
          @reveal="$emit('reveal', {x, y})"
          @flag="$emit('flag', {x, y})"
          @chord="$emit('chord', {x, y})"
        />
      </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Grid } from '../types/game';
import GameCell from './GameCell.vue';

defineProps<{
  grid: Grid
}>();

defineEmits(['reveal', 'flag', 'chord']);
</script>

<style scoped>
.bg-slate-850 {
  background-color: #1e293b;
}
</style>

