import {v4 as uuidv4} from 'uuid';
import places from '../data/places.json';
import {MAX_POINTS_PER_ROUND, MAX_ROUNDS} from "./constants";
import logger from "./utils/logger";

export interface GameRound {
  placeId: number;
  startedAt: number;
  points: number;
}

export type GameId = string;

export interface Game {
  id: GameId;
  createdAt: number;
  rounds: GameRound[];
  currentRound: number;
  totalPoints: number;
  isSaved: boolean;
  removeAt: number; // timestamp
}

export const games = new Map<GameId, Game>();

export function createGame(): Game {
  const id: GameId = uuidv4();

  const rounds: GameRound[] = Array.from({length: MAX_ROUNDS}, () => ({
    placeId: Math.floor(Math.random() * places.length),
    startedAt: -1,
    points: -1
  }));

  const game: Game = {
    id,
    createdAt: Date.now(),
    rounds,
    currentRound: 0,
    totalPoints: 0,
    isSaved: false,
    removeAt: -1,
  };

  games.set(id, game);

  return game;
}

export function deleteGame(id: string): void {
  games.delete(id);
}

export function isGameExists(id: string): boolean {
  return games.has(id);
}

export function getGame(id: string): Game | undefined {
  return games.get(id);
}

export function calculatePoints(meterDistance: number) {
  const exp = Math.exp(-((meterDistance - 2) / 13));
  return Math.min(MAX_POINTS_PER_ROUND, Math.ceil(MAX_POINTS_PER_ROUND * exp));
}

export function validateGames() {
  const now = Date.now();
  for (const id in games) {
    const game = games.get(id);
    if (!game) continue;
    if (game.removeAt === -1) continue;
    if (game.removeAt < now) continue;

    deleteGame(id);
    logger.info(`Game expired ${id} removed: ${game.id}`);
  }
}