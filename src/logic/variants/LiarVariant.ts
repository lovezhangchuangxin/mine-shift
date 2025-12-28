import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class LiarVariant implements GameVariant {
  id = "liar";
  name = "谎言模式";
  description =
    "网格中某些数字是错误的（实际数值 +/- 1）。你需要通过逻辑推理找出真相。";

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
    const realCount = neighbors.reduce((count, p) => {
      return count + (grid[p.y][p.x].isMine > 0 ? 1 : 0);
    }, 0);

    // 15% 的概率成为谎言格子
    const cell = grid[point.y][point.x];
    if (cell.variantData?.isLiar) {
      const offset = Math.random() > 0.5 ? 1 : -1;
      let fakeCount = realCount + offset;
      if (fakeCount < 0) fakeCount = realCount + 1;
      return fakeCount;
    }

    return realCount;
  }

  onInitialize(grid: Grid): void {
    // 随机标记 15% 的非雷格子为“谎言者”
    grid.forEach((row) => {
      row.forEach((cell) => {
        if (cell.isMine === 0 && Math.random() < 0.15) {
          cell.variantData = { ...cell.variantData, isLiar: true };
        }
      });
    });
  }
}
