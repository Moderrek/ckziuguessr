import {v4 as uuidv4} from 'uuid';
import places from '../data/places.json';
import {MAX_ROUNDS} from "./constants";

export interface GameRound {
  place_id: number;
  points: number;
}

export type GameId = string;

export interface Game {
  id: GameId;
  rounds: GameRound[];
  currentRound: number;
  totalPoints: number;
}

export const games = new Map<GameId, Game>();

export function createGame(): Game {
  const id: GameId = uuidv4();

  const rounds: GameRound[] = Array.from({length: MAX_ROUNDS}, () => ({
    place_id: Math.floor(Math.random() * places.length),
    points: 0
  }));

  const game: Game = {
    id,
    rounds,
    currentRound: 0,
    totalPoints: 0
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