1. 我想复刻《14 种扫雷变体》这款扫雷游戏。请你设计游戏的策划案，包含游戏的玩法、变体的具体规则等，不要包含技术实现细节。策划案写在 docs 目录下

2. 你的想法和《14 种扫雷变体》不一样，并不算复刻，但是也算不错的想法，暂时案你的想法来吧。现在请继续完善策划案，增加游戏交互的详细设计

3. 现在根据游戏策划案，在 docs 下编写具体的技术方案，要求采用 tauri2+vue3+typescript+tailwindcss 等，你可以补充其他的依赖，设计页面路由

4. 请按照之前设计的策划案 and 技术方案设计开发步骤，一步步完成开发

5. 修复报错：Uncaught TypeError: Cannot read properties of undefined (reading 'length') at Proxy.\_sfc_render (GameBoard.vue:5:65)

6. 继续完成后面的开发内容：实现了谎言模式 (Liar) 和双雷模式 (Double)，并重构了核心引擎以支持变体自定义初始化逻辑。

7. 在完成其他模式之前，先完成设置和统计功能：实现了基于 Pinia 和 tauri-plugin-store 的持久化设置与统计功能。

8. 修复设置和统计页面无法上下滚动的问题：移除了 App.vue 中的全局 overflow: hidden，并在根容器启用 overflow-y-auto。

9. 阻止所有页面的过度滚动（Overscroll/Bounce）效果：在 html, body 以及根容器上应用了 overscroll-behavior: none。

10. 重新读取 AGENTS.md 的要求，并完成剩下的扫雷规则。

11. 完善 README.md 并记录后续开发的 TODO 事项。

12. 阅读整个项目，继续开发剩下的几种扫雷变体：实现了颜色变体 (Colored)、三元模式 (Triad) 和连锁反应 (Chain)，补全了全部 14 种扫雷变体。

13. 请完成移动端适配，确保移动端也能进行各种游戏操作：实现了基于触控的长按插旗、双击快捷清理，并优化了所有页面的响应式布局与滚动体验。

14. 修复报错：修复了 GameBoard.vue 中模板标签未闭合导致的编译错误。

15. 修复 Rust 编译报错：解决了在 Android/iOS 平台上由于缺失 tauri-plugin-window-state 插件导致的构建失败问题。

16. 优化游戏布局：实现了扫雷局面的垂直居中显示，并将顶部标题栏固定。

17. 进一步微调布局：将游戏局面向上提升了 10vh，使视觉重心更符合操作习惯。

18. 修复 TypeScript 编译错误：解决了多处变量未使用、Tauri Store 加载选项缺失以及类型不匹配的问题。
