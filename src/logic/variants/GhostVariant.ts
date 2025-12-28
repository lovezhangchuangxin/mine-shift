import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class GhostVariant implements GameVariant {
  id = "ghost";
  name = "幽灵模式";
  description = "数字提示会随点击而发生位置偏移或短暂消失。";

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

    // 幽灵逻辑：20% 的概率显示错误的数字（偏移），或者显示为 0
    if (Math.random() < 0.2) {
      return Math.max(0, realCount + (Math.random() > 0.5 ? 1 : -1));
    }

    return realCount;
  }

  onCellClick(_point: Point, grid: Grid): void {
    // 每次点击后，随机刷新一些已揭开格子的数字（模拟幽灵闪烁）
    grid.forEach(row => row.forEach(cell => {
      if (cell.status === 'revealed' && Math.random() < 0.1) {
        cell.neighborMines = this.calculateDisplayNumber({x: cell.x, y: cell.y}, grid);
      }
    }));
  }
}

