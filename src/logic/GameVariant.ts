import { CellData, Grid, Point } from '../types/game';

export interface GameVariant {
  id: string;
  name: string;
  description: string;

  /**
   * 获取某个方块的“邻居”点。
   * 不同变体对“邻居”的定义不同（如骑士模式是马走日，六边形是周围6格）。
   */
  getNeighbors(point: Point, width: number, height: number): Point[];

  /**
   * 计算方块上显示的数字。
   * 默认为周围雷数，但某些变体（如双雷、谎言）会重写此逻辑。
   */
  calculateDisplayNumber(point: Point, grid: Grid): number;

  /**
   * 初始化网格时的特殊处理（如预先揭开某些格，或者放置特殊类型的雷）。
   */
  onInitialize?(grid: Grid): void;

  /**
   * 自定义布雷逻辑。如果返回 true，则表示该变体已处理布雷，GameCore 不再执行默认布雷。
   */
  customPlaceMines?(grid: Grid, mineCount: number, exclude: Point, neighbors: Point[]): boolean;

  /**
   * 点击方块时的特殊处理（如连锁反应、幽灵模式逻辑）。
   */
  onCellClick?(point: Point, grid: Grid): void;
}

