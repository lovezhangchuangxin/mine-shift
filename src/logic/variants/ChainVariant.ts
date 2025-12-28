import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class ChainVariant implements GameVariant {
  id = "chain";
  name = "连锁反应";
  description = "地雷分为‘核心雷’和‘子雷’。数字仅显示周围‘核心雷’的数量，但碰到任何雷都会失败。";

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
    let coreCount = 0;

    for (const p of neighbors) {
      const cell = grid[p.y][p.x];
      if (cell.isMine > 0 && cell.variantData?.isCore) {
        coreCount++;
      }
    }

    return coreCount;
  }

  customPlaceMines(grid: Grid, mineCount: number, exclude: Point, neighbors: Point[]): boolean {
    const height = grid.length;
    const width = grid[0].length;
    let minesPlaced = 0;

    // 核心雷占比约 60%
    const coreMineTarget = Math.floor(mineCount * 0.6);

    while (minesPlaced < mineCount) {
      const x = Math.floor(Math.random() * width);
      const y = Math.floor(Math.random() * height);

      const isExclude = (x === exclude.x && y === exclude.y) || 
                       neighbors.some(p => p.x === x && p.y === y);

      if (grid[y][x].isMine === 0 && !isExclude) {
        grid[y][x].isMine = 1;
        grid[y][x].variantData = {
          ...grid[y][x].variantData,
          isCore: minesPlaced < coreMineTarget
        };
        minesPlaced++;
      }
    }
    return true;
  }
}

