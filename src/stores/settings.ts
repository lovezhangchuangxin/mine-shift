import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useSettingsStore = defineStore('settings', () => {
  const theme = ref('default');
  const volume = ref(70);
  const difficulty = ref({
    width: 10,
    height: 10,
    mines: 10
  });

  // 未来可以集成 tauri-plugin-store 的 load/save 逻辑
  
  return {
    theme,
    volume,
    difficulty
  };
});

