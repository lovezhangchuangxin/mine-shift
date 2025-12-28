import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class ColoredVariant implements GameVariant {
  id = "colored";
  name = "颜色变体";
  description = "地雷分为红蓝两色。数字提示也带有颜色，仅代表周围该颜色地雷的数量。";

  getNeighbors(point: Point, width: number, height: number): Point[] {
    const neighbors: Point[] = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = point.x + dx;
        const ny = point.y + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          neighbors.push({ x: nx, y: ny });
        }
      }
    }
    return neighbors;
  }

  calculateDisplayNumber(point: Point, grid: Grid): number {
    const neighbors = this.getNeighbors(point, grid[0].length, grid.length);
    let redCount = 0;
    let blueCount = 0;

    for (const p of neighbors) {
      const cell = grid[p.y][p.x];
      if (cell.isMine > 0) {
        if (cell.variantData?.mineColor === 'red') {
          redCount++;
        } else {
          blueCount++;
        }
      }
    }

    // 存储到 variantData 供 UI 使用
    const cell = grid[point.y][point.x];
    cell.variantData = {
      ...cell.variantData,
      redCount,
      blueCount
    };

    // 返回总数，虽然 UI 可能会显示两个数字
    return redCount + blueCount;
  }

  customPlaceMines(grid: Grid, mineCount: number, exclude: Point, neighbors: Point[]): boolean {
    const height = grid.length;
    const width = grid[0].length;
    let minesPlaced = 0;

    while (minesPlaced < mineCount) {
      const x = Math.floor(Math.random() * width);
      const y = Math.floor(Math.random() * height);

      const isExclude = (x === exclude.x && y === exclude.y) || 
                       neighbors.some(p => p.x === x && p.y === y);

      if (grid[y][x].isMine === 0 && !isExclude) {
        grid[y][x].isMine = 1;
        // 随机分配颜色
        grid[y][x].variantData = {
          ...grid[y][x].variantData,
          mineColor: Math.random() > 0.5 ? 'red' : 'blue'
        };
        minesPlaced++;
      }
    }
    return true;
  }
}

