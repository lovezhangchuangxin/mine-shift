<template>
  <div class="min-h-screen bg-slate-900 overflow-hidden">
    <router-view v-slot="{ Component }">
      <transition
        name="fade"
        mode="out-in"
      >
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

body {
  @apply antialiased select-none cursor-default;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
</style>
