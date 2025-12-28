import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class IsolatedVariant implements GameVariant {
  id = "isolated";
  name = "孤岛模式";
  description = "任何两个地雷都不能在水平、垂直或对角线方向上相邻。";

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
    return neighbors.reduce((count, p) => {
      return count + (grid[p.y][p.x].isMine > 0 ? 1 : 0);
    }, 0);
  }

  customPlaceMines(grid: Grid, mineCount: number, exclude: Point, excludeNeighbors: Point[]): boolean {
    const height = grid.length;
    const width = grid[0].length;
    let minesPlaced = 0;
    let attempts = 0;

    const isExcluded = (x: number, y: number) => {
      if (x === exclude.x && y === exclude.y) return true;
      return excludeNeighbors.some(p => p.x === x && p.y === y);
    };

    const hasAdjacentMine = (x: number, y: number) => {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            if (grid[ny][nx].isMine > 0) return true;
          }
        }
      }
      return false;
    };

    while (minesPlaced < mineCount && attempts < width * height * 2) {
      attempts++;
      const x = Math.floor(Math.random() * width);
      const y = Math.floor(Math.random() * height);

      if (grid[y][x].isMine === 0 && !isExcluded(x, y) && !hasAdjacentMine(x, y)) {
        grid[y][x].isMine = 1;
        minesPlaced++;
      }
    }

    return true;
  }
}

