import { defineStore } from 'pinia';
import { ref } from 'vue';
import { load } from '@tauri-apps/plugin-store';

export const useSettingsStore = defineStore('settings', () => {
  const theme = ref('default');
  const volume = ref(70);
  const difficulty = ref({
    width: 10,
    height: 10,
    mines: 10
  });

  const storePromise = load('settings.json', { autoSave: true, defaults: {} });

  async function loadSettings() {
    const store = await storePromise;
    const savedTheme = await store.get<string>('theme');
    const savedVolume = await store.get<number>('volume');
    const savedDifficulty = await store.get<any>('difficulty');

    if (savedTheme) theme.value = savedTheme;
    if (typeof savedVolume === 'number') volume.value = savedVolume;
    if (savedDifficulty) difficulty.value = savedDifficulty;
  }

  async function updateTheme(newTheme: string) {
    theme.value = newTheme;
    const store = await storePromise;
    await store.set('theme', newTheme);
  }

  async function updateVolume(newVolume: number) {
    volume.value = newVolume;
    const store = await storePromise;
    await store.set('volume', newVolume);
  }

  async function updateDifficulty(newDifficulty: any) {
    difficulty.value = newDifficulty;
    const store = await storePromise;
    await store.set('difficulty', newDifficulty);
  }

  return {
    theme,
    volume,
    difficulty,
    loadSettings,
    updateTheme,
    updateVolume,
    updateDifficulty
  };
});
