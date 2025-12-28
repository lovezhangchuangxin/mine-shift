export type CellStatus = 'unrevealed' | 'revealed' | 'flagged' | 'exploded' | 'wrong-flag';

export interface Point {
  x: number;
  y: number;
}

export interface CellData {
  x: number;
  y: number;
  isMine: boolean;
  mineCount: number; // 周围雷数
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

