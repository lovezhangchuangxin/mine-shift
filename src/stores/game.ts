import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { GameCore } from "../logic/GameCore";
import { ClassicVariant } from "../logic/variants/ClassicVariant";
import { KnightVariant } from "../logic/variants/KnightVariant";
import { LiarVariant } from "../logic/variants/LiarVariant";
import { DoubleVariant } from "../logic/variants/DoubleVariant";
import { ConnectedVariant } from "../logic/variants/ConnectedVariant";
import { IsolatedVariant } from "../logic/variants/IsolatedVariant";
import { LineVariant } from "../logic/variants/LineVariant";
import { SightVariant } from "../logic/variants/SightVariant";
import { HexVariant } from "../logic/variants/HexVariant";
import { AreaVariant } from "../logic/variants/AreaVariant";
import { GhostVariant } from "../logic/variants/GhostVariant";
import { ColoredVariant } from "../logic/variants/ColoredVariant";
import { TriadVariant } from "../logic/variants/TriadVariant";
import { ChainVariant } from "../logic/variants/ChainVariant";
import { GameDifficulty, Point, GameStatus } from "../types/game";
import { GameVariant } from "../logic/GameVariant";

export const useGameStore = defineStore("game", () => {
  const core = ref<GameCore>(new GameCore(new ClassicVariant()));
  const grid = ref(core.value.getGrid());
  const status = ref<GameStatus>("ready");
  const timer = ref(0);
  const timerInterval = ref<any>(null);

  function getVariantById(id: string): GameVariant {
    switch (id) {
      case "knight":
        return new KnightVariant();
      case "liar":
        return new LiarVariant();
      case "double":
        return new DoubleVariant();
      case "connected":
        return new ConnectedVariant();
      case "isolated":
        return new IsolatedVariant();
      case "line":
        return new LineVariant();
      case "sight":
        return new SightVariant();
      case "hex":
        return new HexVariant();
      case "area":
        return new AreaVariant();
      case "ghost":
        return new GhostVariant();
      case "colored":
        return new ColoredVariant();
      case "triad":
        return new TriadVariant();
      case "chain":
        return new ChainVariant();
      case "classic":
      default:
        return new ClassicVariant();
    }
  }

  function initGame(variantId: string, difficulty: GameDifficulty) {
    const variant = getVariantById(variantId);
    core.value = new GameCore(variant);
    core.value.init(difficulty);
    updateState();
    resetTimer();
  }

  function updateState() {
    grid.value = [...core.value.getGrid().map(row => [...row])];
    status.value = core.value.getStatus();
    
    if (status.value === 'playing' && !timerInterval.value) {
      startTimer();
    } else if (status.value !== 'playing') {
      stopTimer();
    }
  }

  function handleReveal(p: Point) {
    core.value.revealCell(p);
    updateState();
  }

  function handleFlag(p: Point) {
    core.value.toggleFlag(p);
    updateState();
  }

  function handleChording(p: Point) {
    core.value.chording(p);
    updateState();
  }

  function startTimer() {
    if (timerInterval.value) return;
    timerInterval.value = setInterval(() => {
      timer.value++;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval.value) {
      clearInterval(timerInterval.value);
      timerInterval.value = null;
    }
  }

  function resetTimer() {
    stopTimer();
    timer.value = 0;
  }

  const remainingMines = computed(() => core.value.getRemainingMines());

  return {
    grid,
    status,
    timer,
    remainingMines,
    initGame,
    handleReveal,
    handleFlag,
    handleChording
  };
});

