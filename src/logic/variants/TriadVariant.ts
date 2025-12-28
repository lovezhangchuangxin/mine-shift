import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class TriadVariant implements GameVariant {
  id = "triad";
  name = "三元模式";
  description = "网格逻辑变为三角形，数字表示与之相邻的 12 个三角形中的地雷数。";

  getNeighbors(point: Point, width: number, height: number): Point[] {
    const { x, y } = point;
    const neighbors: Point[] = [];
    const isUp = (x + y) % 2 === 0;

    const potentialNeighbors: { dx: number, dy: number }[] = [
      // 同一行
      { dx: -1, dy: 0 }, { dx: 1, dy: 0 },
      { dx: -2, dy: 0 }, { dx: 2, dy: 0 },
    ];

    if (isUp) {
      // 上方一行 (3个顶点接触)
      potentialNeighbors.push({ dx: -1, dy: -1 }, { dx: 0, dy: -1 }, { dx: 1, dy: -1 });
      // 下方一行 (5个，包含1个边接触)
      potentialNeighbors.push({ dx: -2, dy: 1 }, { dx: -1, dy: 1 }, { dx: 0, dy: 1 }, { dx: 1, dy: 1 }, { dx: 2, dy: 1 });
    } else {
      // 上方一行 (5个，包含1个边接触)
      potentialNeighbors.push({ dx: -2, dy: -1 }, { dx: -1, dy: -1 }, { dx: 0, dy: -1 }, { dx: 1, dy: -1 }, { dx: 2, dy: -1 });
      // 下方一行 (3个顶点接触)
      potentialNeighbors.push({ dx: -1, dy: 1 }, { dx: 0, dy: 1 }, { dx: 1, dy: 1 });
    }

    for (const offset of potentialNeighbors) {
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

