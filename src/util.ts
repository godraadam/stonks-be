import crypto from "crypto";
import { GameState } from "./types";
import { stocks } from "./consts";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateGameId(): string {
  return Array.from(
    crypto.randomFillSync(new Uint8Array(4)),
    (x) => letters[x % letters.length]
  ).join("");
}

export function generateSession(): string {
  return crypto.randomBytes(16).toString("hex");
}

export function shuffle<T>(array: Array<T>) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getCurrentPriceOfStock(stockId: number, gameState: GameState) {
  const stock = stocks.find((stock) => stock.stockId == stockId);
  if (!stock) {
    return;
  }
  const stockSector = stock.sector;
  const sectorPosition = gameState.board.sectorIndicators[stockSector];
  return stock.stockPriceScale[sectorPosition];
}
