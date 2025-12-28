import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class HexVariant implements GameVariant {
  id = "hex";
  name = "六边形模式";
  description = "逻辑网格变为六边形，数字表示周围 6 个相邻单元格中的地雷数。";

  getNeighbors(point: Point, width: number, height: number): Point[] {
    const neighbors: Point[] = [];
    const { x, y } = point;

    // 使用交错网格逻辑 (Staggered Grid)
    // 偶数行和奇数行的邻居偏移量不同
    const offsets = y % 2 === 0 
      ? [
          { dx: -1, dy: -1 }, { dx: 0, dy: -1 },
          { dx: -1, dy: 0 }, { dx: 1, dy: 0 },
          { dx: -1, dy: 1 }, { dx: 0, dy: 1 }
        ]
      : [
          { dx: 0, dy: -1 }, { dx: 1, dy: -1 },
          { dx: -1, dy: 0 }, { dx: 1, dy: 0 },
          { dx: 0, dy: 1 }, { dx: 1, dy: 1 }
        ];

    for (const offset of offsets) {
      const nx = x + offset.dx;
      const ny = y + offset.dy;
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        neighbors.push({ x: nx, y: ny });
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
}

