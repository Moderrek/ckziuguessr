import { v4 as uuidv4 } from 'uuid';
import { MAX_POINTS_PER_ROUND, MAX_ROUNDS, PERFECT_RADIUS_METERS, SCORE_DECAY_METERS } from "./constants";
import logger from "./utils/logger";
import { Timestamp } from './utils/time';
import { places } from './places';
import assert from 'assert';

/**
 * GameRound represents a single round of the game,
 * where the player needs to guess the location of a place.
 * 
 * placeId: the index of the place in the places array
 * startedAt: timestamp when the round started
 * points: points scored for this round, -1 if not scored yet
 */
export interface GameRound {
    placeId: number;
    startedAt: Timestamp;
    points: number;
}

// Game represents a single game session for a player.
export type GameId = string;

/**
 * Game represents a single game session for a player.
 * 
 * id: unique identifier for the game
 * createdAt: timestamp when the game was created
 * rounds: array of rounds in the game
 * currentRound: index of the current round
 * totalPoints: total points scored in the game
 * isSaved: whether the game has been saved to the database
 * removeAt: timestamp when the game should be removed from memory, -1 if not set
 */
export interface Game {
    id: GameId;
    createdAt: Timestamp;
    rounds: GameRound[];
    currentRound: number;
    totalPoints: number;
    isSaved: boolean;
    removeAt: Timestamp;
}

export const games = new Map<GameId, Game>();

export function createGame(): Game {
    assert(places.length > 0, "No places available to create a game. Please check the data/places directory.");
    assert(MAX_ROUNDS > 0, "MAX_ROUNDS must be greater than 0 to create a game.");

    const uuid: GameId = uuidv4();

    const rounds: GameRound[] = Array.from({ length: MAX_ROUNDS }, () => ({
        placeId: Math.floor(Math.random() * places.length),
        startedAt: -1 as Timestamp,
        points: -1 as Timestamp
    }));

    const game: Game = {
        id: uuid,
        createdAt: Date.now() as Timestamp,
        rounds,
        currentRound: 0,
        totalPoints: 0,
        isSaved: false,
        removeAt: -1 as Timestamp,
    };

    games.set(uuid, game);

    return game;
}

export function calculatePoints(meterDistance: number) {
    // The scoring formula is based on an exponential decay function.
    // The closer the guess is to the actual location, the more points are awarded.
    // The points decay as the distance increases, with a perfect score at 0-2 meters and a significant drop after 13 meters.
    const normalizedDistance = meterDistance - PERFECT_RADIUS_METERS;
    const exp = Math.exp(-(normalizedDistance / SCORE_DECAY_METERS));

    return Math.min(
        MAX_POINTS_PER_ROUND,
        Math.ceil(MAX_POINTS_PER_ROUND * exp)
    );
}

export function validateGames() {
    const now: Timestamp = Date.now() as Timestamp;

    for (const id in games) {
        const game = games.get(id);

        if (!game) continue;
        if (game.removeAt === -1) continue;
        if (game.removeAt < now) continue;

        deleteGame(id);
        logger.info(`Game expired ${id} removed: ${game.id}`);
    }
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
