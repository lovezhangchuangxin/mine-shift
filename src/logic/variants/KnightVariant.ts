import { GameVariant } from '../GameVariant';
import { Point, Grid } from '../../types/game';

export class KnightVariant implements GameVariant {
  id = 'knight';
  name = '骑士模式';
  description = '数字表示呈“马走日”距离（国际象棋骑士移动路径）的 8 个位置上的地雷总数。';

  getNeighbors(point: Point, width: number, height: number): Point[] {
    const neighbors: Point[] = [];
    const offsets = [
      { dx: 1, dy: 2 }, { dx: 2, dy: 1 },
      { dx: -1, dy: 2 }, { dx: -2, dy: 1 },
      { dx: 1, dy: -2 }, { dx: 2, dy: -1 },
      { dx: -1, dy: -2 }, { dx: -2, dy: -1 }
    ];

    for (const offset of offsets) {
      const nx = point.x + offset.dx;
      const ny = point.y + offset.dy;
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

