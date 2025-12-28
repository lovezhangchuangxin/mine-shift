import { GameVariant } from "../GameVariant";
import { Point, Grid } from "../../types/game";

export class AreaVariant implements GameVariant {
  id = "area";
  name = "区域模式";
  description = "地图被划分为若干个不规则区域。数字表示该区域内所有地雷的总数。";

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
    const areaId = grid[point.y][point.x].variantData?.areaId;
    if (areaId === undefined) return 0;

    let totalMines = 0;
    grid.forEach(row => row.forEach(cell => {
      if (cell.variantData?.areaId === areaId && cell.isMine > 0) {
        totalMines++;
      }
    }));
    return totalMines;
  }

  onInitialize(grid: Grid): void {
    const height = grid.length;
    const width = grid[0].length;
    const areaMap: number[][] = Array.from({ length: height }, () => Array(width).fill(-1));
    
    // 随机选择区域中心
    const areaCount = Math.floor((width * height) / 10);
    const centers: Point[] = [];
    for (let i = 0; i < areaCount; i++) {
      let cx, cy;
      do {
        cx = Math.floor(Math.random() * width);
        cy = Math.floor(Math.random() * height);
      } while (areaMap[cy][cx] !== -1);
      areaMap[cy][cx] = i;
      centers.push({ x: cx, y: cy });
    }

    // 泛洪填充分配区域
    const queue: {x: number, y: number, id: number}[] = centers.map((p, i) => ({...p, id: i}));
    while (queue.length > 0) {
      const {x, y, id} = queue.shift()!;
      const neighbors = [{dx:0,dy:1},{dx:0,dy:-1},{dx:1,dy:0},{dx:-1,dy:0}];
      for (const dir of neighbors) {
        const nx = x + dir.dx;
        const ny = y + dir.dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && areaMap[ny][nx] === -1) {
          areaMap[ny][nx] = id;
          queue.push({x: nx, y: ny, id});
        }
      }
    }

    // 将 areaId 存入 cell.variantData
    grid.forEach((row, y) => row.forEach((cell, x) => {
      cell.variantData = { ...cell.variantData, areaId: areaMap[y][x] };
    }));
  }
}

