import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class ConnectedVariant implements GameVariant {
  id = "connected";
  name = "连通模式";
  description = "所有的地雷必须在水平或垂直方向上连成一个整体。";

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
    const isExcluded = (x: number, y: number) => {
      if (x === exclude.x && y === exclude.y) return true;
      return excludeNeighbors.some(p => p.x === x && p.y === y);
    };

    // 随机选择一个起始点放雷
    let startX, startY;
    do {
      startX = Math.floor(Math.random() * width);
      startY = Math.floor(Math.random() * height);
    } while (isExcluded(startX, startY));

    grid[startY][startX].isMine = 1;
    let minesPlaced = 1;

    const minePoints: Point[] = [{ x: startX, y: startY }];

    // 使用广度优先搜索式的扩展来保证连通性
    while (minesPlaced < mineCount) {
      const candidates: Point[] = [];
      for (const p of minePoints) {
        // 仅水平和垂直方向
        const directions = [{dx: 0, dy: 1}, {dx: 0, dy: -1}, {dx: 1, dy: 0}, {dx: -1, dy: 0}];
        for (const dir of directions) {
          const nx = p.x + dir.dx;
          const ny = p.y + dir.dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && grid[ny][nx].isMine === 0 && !isExcluded(nx, ny)) {
            if (!candidates.some(c => c.x === nx && c.y === ny)) {
              candidates.push({ x: nx, y: ny });
            }
          }
        }
      }

      if (candidates.length === 0) break; // 无法继续放置

      const nextIdx = Math.floor(Math.random() * candidates.length);
      const nextPoint = candidates[nextIdx];
      grid[nextPoint.y][nextPoint.x].isMine = 1;
      minePoints.push(nextPoint);
      minesPlaced++;
    }

    return true;
  }
}

