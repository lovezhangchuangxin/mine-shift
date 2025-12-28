import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class SightVariant implements GameVariant {
  id = "sight";
  name = "视距模式";
  description = "数字表示从该点向四个基本方向看去，直到遇到地雷或边界为止能看到的“空地”总数。";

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
    const width = grid[0].length;
    const height = grid.length;
    let count = 0;

    const directions = [{dx: 0, dy: 1}, {dx: 0, dy: -1}, {dx: 1, dy: 0}, {dx: -1, dy: 0}];

    for (const dir of directions) {
      let nx = point.x + dir.dx;
      let ny = point.y + dir.dy;
      while (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        if (grid[ny][nx].isMine > 0) {
          break;
        }
        count++;
        nx += dir.dx;
        ny += dir.dy;
      }
    }

    return count;
  }
}

