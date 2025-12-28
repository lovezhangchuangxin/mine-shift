import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class LineVariant implements GameVariant {
  id = "line";
  name = "行列模式";
  description = "数字表示该行与该列中地雷的总数之和。";

  getNeighbors(point: Point, width: number, height: number): Point[] {
    const neighbors: Point[] = [];
    // 在行列模式下，逻辑上的“邻居”是整行和整列
    // 但为了扩散（Flood Fill）逻辑，我们可能需要定义邻居
    // 如果数字是 0，应该扩散到整行整列？
    // 这里为了简单，扩散仍然使用周围 8 格，但数字计算使用整行整列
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

    // 计算行
    for (let x = 0; x < width; x++) {
      if (grid[point.y][x].isMine > 0) count++;
    }

    // 计算列
    for (let y = 0; y < height; y++) {
      if (grid[y][point.x].isMine > 0) count++;
    }

    // 如果当前格是雷，上面的逻辑会计算两次，减去一次
    if (grid[point.y][point.x].isMine > 0) {
      count--;
    }

    return count;
  }
}

