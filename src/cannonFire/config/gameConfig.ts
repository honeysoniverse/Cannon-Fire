import type { GameConfig } from "../types";

export const gameConfig: GameConfig = {
  targets: [
    { id: 't1', x: 650, y: 100, radius: 25 },
    { id: 't2', x: 600, y: 200, radius: 30 },
    { id: 't3', x: 700, y: 300, radius: 20 },
    { id: 't4', x: 650, y: 400, radius: 28 },
    { id: 't5', x: 550, y: 250, radius: 22 }
  ],
  cannon: {
    x: 80,
    y: 250,
    length: 50
  },
  physics: {
    gravity: 0.3,
    initialSpeed: 18
  }
};