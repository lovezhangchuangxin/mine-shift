# 《Mine Shift》（扫雷变体）技术方案

## 1. 技术栈选型

- **跨端框架**：[Tauri 2.0](https://v2.tauri.app/) (Rust + Webview)
- **前端框架**：[Vue 3 (Composition API)](https://vuejs.org/)
- **编程语言**：[TypeScript](https://www.typescriptlang.org/)
- **样式处理**：[TailwindCSS](https://tailwindcss.com/)
- **状态管理**：[Pinia](https://pinia.vuejs.org/)
- **路由管理**：[Vue Router](https://router.vuejs.org/)
- **图标库**：[Lucide Vue Next](https://lucide.dev/guide/packages/lucide-vue-next)
- **动画库**：[Animate.css](https://animate.style/) + [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **构建工具**：[Vite](https://vitejs.dev/)

## 2. 核心架构设计

### 2.1 逻辑与表现分离

为了支持 14 种变体，核心游戏引擎将采用面向对象/策略模式设计：

- **GameCore**: 负责维护网格状态、点击逻辑、胜利/失败判定。
- **VariantStrategy**: 抽象接口，定义不同变体的“获取邻居雷数”、“有效点击范围”等规则。
- **Vue Components**: 仅负责渲染 `GameCore` 提供的状态数据。

### 2.2 状态管理 (Pinia Stores)

- `useGameStore`: 存储当前棋盘数据（二维数组）、计时器、雷数、游戏状态（玩中、胜利、失败）。
- `useSettingsStore`: 存储用户配置（皮肤、音量、难度预设）。
- `useProgressStore`: 存储关卡解锁进度和历史最高记录。

## 3. 页面路由设计 (Vue Router)

| 路径             | 页面名称          | 功能描述                                        |
| :--------------- | :---------------- | :---------------------------------------------- |
| `/`              | `HomeView`        | 游戏主菜单，包含开始游戏、设置、关于。          |
| `/levels`        | `LevelSelectView` | 关卡/模式选择界面，展示 14 种变体的解锁状态。   |
| `/play/:variant` | `GameView`        | 核心游戏界面，根据 URL 参数加载对应的变体策略。 |
| `/settings`      | `SettingsView`    | 综合设置页面。                                  |
| `/stats`         | `StatisticsView`  | 统计数据与成就展示。                            |

## 4. 关键组件开发

### 4.1 `GameBoard.vue`

- 职责：渲染游戏网格。
- 优化：对于超大地图，使用 **虚拟列表 (Virtual Grid)** 或 Canvas 渲染以保证性能。
- 交互：监听 `contextmenu` 禁用默认菜单，实现自定义右键插旗。

### 4.2 `GameCell.vue`

- 职责：单个方块的渲染。
- 状态：`unrevealed`, `revealed`, `flagged`, `bomb`, `exploded`。
- 动画：使用 Tailwind 结合 CSS Transition 实现平滑翻转。

### 4.3 `ControlBar.vue`

- 职责：顶部计时器、雷数显示及功能按钮（重开、暂停）。

## 5. 变体实现方案示例（TypeScript 逻辑）

```typescript
// 定义变体接口
interface GameVariant {
  getName(): string;
  getNeighbors(x: number, y: number, board: Grid): Point[];
  calculateMineCount(cell: Cell, neighbors: Cell[]): number;
  checkWinCondition(board: Grid): boolean;
}

// 骑士模式实现示例
class KnightVariant implements GameVariant {
  getNeighbors(x: number, y: number): Point[] {
    // 实现马走日的 8 个偏移坐标
    return [
      { x: x + 1, y: y + 2 },
      { x: x + 2, y: y + 1 }, // ... 等
    ];
  }
}
```

## 6. Tauri 2 集成点

- **窗口管理**：使用 `tauri-plugin-window-state` 记住用户关闭前的窗口大小和位置。
- **本地存储**：使用 `tauri-plugin-store` 持久化存储游戏进度和配置，避免 Web LocalStorage 的容量限制和不稳定性。
- **原生菜单**：自定义 Tauri 菜单，提供快捷键支持（如 `Cmd+R` 快速重开）。
- **性能监控**：在 Rust 层处理某些复杂的地图生成算法（可选，针对超大规模地图）。

## 7. 后续扩展性

- **国际化**：使用 `vue-i18n` 支持多语言。
- **主题化**：通过 Tailwind 的 `dark` 模式或 CSS Variables 实现动态主题切换。
- **自定义关卡**：允许用户导出/导入 JSON 格式的自定义关卡配置。
