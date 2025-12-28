<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
    <h1 class="text-6xl font-bold mb-8 animate__animated animate__fadeInDown">Mine Shift</h1>
    <div class="space-y-4">
      <router-link to="/levels" class="block w-48 py-3 text-center bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors font-semibold">开始游戏</router-link>
      <router-link to="/settings" class="block w-48 py-3 text-center bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors font-semibold">设置</router-link>
      <router-link to="/stats" class="block w-48 py-3 text-center bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors font-semibold">统计</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

