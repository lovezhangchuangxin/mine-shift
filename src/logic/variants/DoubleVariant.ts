import { GameVariant } from '../GameVariant';
import { Point, Grid } from '../../types/game';

export class DoubleVariant implements GameVariant {
  id = 'double';
  name = '双雷模式';
  description = '每个方块可能包含 0、1 或 2 个地雷。数字显示的是周围方块中地雷的总颗数。';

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
      return count + grid[p.y][p.x].isMine;
    }, 0);
  }

  onInitialize(grid: Grid): void {
    // 重新布置地雷，支持双雷
    // 注意：GameCore 的 placeMines 会先放一遍单雷，我们在 onInitialize 中将一部分单雷升级为双雷
    // 或者在 placeMines 逻辑中就处理。这里我们采用“升级”策略。
    const mines: Point[] = [];
    grid.forEach(row => row.forEach(cell => {
      if (cell.isMine > 0) mines.push({ x: cell.x, y: cell.y });
    }));

    // 将 30% 的雷升级为双雷
    const upgradeCount = Math.floor(mines.length * 0.3);
    for (let i = 0; i < upgradeCount; i++) {
      const idx = Math.floor(Math.random() * mines.length);
      const p = mines.splice(idx, 1)[0];
      grid[p.y][p.x].isMine = 2;
    }
    
    // 升级完成后需要重新计算所有格子的数字
    // 但由于 GameCore 会在 onInitialize 之后才调用 calculateAllNumbers（如果我在 startGame 里调的话）
    // 实际上 GameCore 的流程是：startGame -> placeMines -> calculateAllNumbers
    // 所以我需要确保 calculateAllNumbers 能拿到正确的 isMine
  }
}

