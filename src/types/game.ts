export type CellStatus = 'unrevealed' | 'revealed' | 'flagged' | 'exploded' | 'wrong-flag';

export interface Point {
  x: number;
  y: number;
}

export interface CellData {
  x: number;
  y: number;
  isMine: number; // 0: 无雷, 1: 单雷, 2: 双雷 (针对双雷模式)
  neighborMines: number; // 周围雷总数
  status: CellStatus;
  variantData?: any; // 用于存储变体特定的额外数据
}

export type Grid = CellData[][];

export type GameStatus = 'ready' | 'playing' | 'won' | 'lost';

export interface GameDifficulty {
  width: number;
  height: number;
  mines: number;
}

