import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "./router";
import "./index.css";
import "animate.css";
import App from "./App.vue";
import { useSettingsStore } from "./stores/settings";
import { useStatsStore } from "./stores/stats";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// 初始化 Store 并加载数据
const settingsStore = useSettingsStore(pinia);
const statsStore = useStatsStore(pinia);

Promise.all([settingsStore.loadSettings(), statsStore.loadStats()]).then(() => {
  app.mount("#app");
});
