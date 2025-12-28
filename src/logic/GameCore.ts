import {
  Grid,
  Point,
  GameStatus,
  GameDifficulty,
  CellStatus,
} from "../types/game";
import { GameVariant } from "./GameVariant";

export class GameCore {
  private grid: Grid = [];
  private status: GameStatus = "ready";
  private variant: GameVariant;
  private width: number = 0;
  private height: number = 0;
  private mineCount: number = 0;

  constructor(variant: GameVariant) {
    this.variant = variant;
  }

  public init(difficulty: GameDifficulty) {
    this.width = difficulty.width;
    this.height = difficulty.height;
    this.mineCount = difficulty.mines;
    this.status = "ready";
    this.generateEmptyGrid();
  }

  private generateEmptyGrid() {
    this.grid = Array.from({ length: this.height }, (_, y) =>
      Array.from({ length: this.width }, (_, x) => ({
        x,
        y,
        isMine: 0,
        neighborMines: 0,
        status: "unrevealed" as CellStatus,
      }))
    );
  }

  public startGame(firstClick: Point) {
    this.placeMines(firstClick);
    this.variant.onInitialize?.(this.grid);
    this.calculateAllNumbers();
    this.status = "playing";
    this.revealCell(firstClick);
  }

  private placeMines(exclude: Point) {
    const neighbors = this.variant.getNeighbors(
      exclude,
      this.width,
      this.height
    );

    // 如果变体提供了自定义布雷逻辑，则优先使用
    if (
      this.variant.customPlaceMines?.(
        this.grid,
        this.mineCount,
        exclude,
        neighbors
      )
    ) {
      return;
    }

    let minesPlaced = 0;
    while (minesPlaced < this.mineCount) {
      const x = Math.floor(Math.random() * this.width);
      const y = Math.floor(Math.random() * this.height);

      const isExclude =
        (x === exclude.x && y === exclude.y) ||
        neighbors.some((p) => p.x === x && p.y === y);

      if (this.grid[y][x].isMine === 0 && !isExclude) {
        this.grid[y][x].isMine = 1; // 默认放 1 颗雷
        minesPlaced++;
      }
    }
  }

  private calculateAllNumbers() {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.grid[y][x].isMine === 0) {
          this.grid[y][x].neighborMines = this.variant.calculateDisplayNumber(
            { x, y },
            this.grid
          );
        }
      }
    }
  }

  public revealCell(p: Point) {
    if (this.status === "ready") {
      this.startGame(p);
      return;
    }

    if (this.status !== "playing") return;

    const cell = this.grid[p.y][p.x];
    if (cell.status !== "unrevealed") return;

    if (cell.isMine > 0) {
      this.gameOver(false, p);
      return;
    }

    this.floodFill(p);
    this.variant.onCellClick?.(p, this.grid);
    this.checkWin();
  }

  private floodFill(p: Point) {
    const cell = this.grid[p.y][p.x];
    if (cell.status !== "unrevealed" || cell.isMine > 0) return;

    cell.status = "revealed";

    // 如果是 0，则自动扩散
    if (cell.neighborMines === 0) {
      const neighbors = this.variant.getNeighbors(p, this.width, this.height);
      neighbors.forEach((np) => this.floodFill(np));
    }
  }

  public toggleFlag(p: Point) {
    if (this.status !== "playing") return;
    const cell = this.grid[p.y][p.x];
    if (cell.status === "unrevealed") {
      cell.status = "flagged";
    } else if (cell.status === "flagged") {
      cell.status = "unrevealed";
    }
  }

  public chording(p: Point) {
    if (this.status !== "playing") return;
    const cell = this.grid[p.y][p.x];
    if (cell.status !== "revealed" || cell.neighborMines === 0) return;

    const neighbors = this.variant.getNeighbors(p, this.width, this.height);
    const flaggedCount = neighbors.filter(
      (np) => this.grid[np.y][np.x].status === "flagged"
    ).length;

    if (flaggedCount === cell.neighborMines) {
      neighbors.forEach((np) => {
        if (this.grid[np.y][np.x].status === "unrevealed") {
          this.revealCell(np);
        }
      });
    }
  }

  private checkWin() {
    const isWin = this.grid.every((row) =>
      row.every((cell) => cell.isMine > 0 || cell.status === "revealed")
    );
    if (isWin) {
      this.status = "won";
    }
  }

  private gameOver(win: boolean, hitPoint?: Point) {
    this.status = win ? "won" : "lost";
    // 揭开所有雷
    this.grid.forEach((row) => {
      row.forEach((cell) => {
        if (cell.isMine > 0) {
          if (cell.status !== "flagged") {
            cell.status = "exploded";
          }
        } else if (cell.status === "flagged") {
          cell.status = "wrong-flag";
        }
      });
    });
    if (hitPoint) {
      this.grid[hitPoint.y][hitPoint.x].status = "exploded";
    }
  }

  public getGrid() {
    return this.grid;
  }
  public getStatus() {
    return this.status;
  }
  public getRemainingMines() {
    let flags = 0;
    this.grid.forEach((row) =>
      row.forEach((c) => {
        if (c.status === "flagged") flags++;
      })
    );
    return this.mineCount - flags;
  }
}
