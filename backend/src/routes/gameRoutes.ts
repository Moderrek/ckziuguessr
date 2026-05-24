import { Router } from 'express';
import { calculatePoints, createGame, getGame } from "../game";
import logger from "../utils/logger";
import { getDatabase } from "../database";
import { Timestamp } from '../utils/time';
import { ROUND_TIME_MS } from '../constants';
import { Place, places } from '../places';

const router = Router();

router.get("/new", (req, res) => {
    const game = createGame();

    logger.info(`created new game: ${game.id}`);

    res.json({
        gameId: game.id
    });
});

router.get("/:id", (req, res) => {
    // Retrieve passed game id from the request parameters
    const gameId = req.params.id;
    if (!gameId) {
        // Invalid request, no game id provided
        res.sendStatus(400);
        return;
    }

    // Find the game with the given id
    const game = getGame(gameId);
    if (!game) {
        // Game not found, return 404
        res.sendStatus(404);
        return;
    }

    res.json({
        gameId: game.id,
        totalPoints: game.totalPoints
    });
});

router.get('/:id/round', (req, res) => {
    // Retrieve passed game id from the request parameters
    const gameId = req.params.id;
    if (!gameId) {
        // Invalid request, no game id provided
        res.sendStatus(400);
        return;
    }

    // Find the game with the given id
    const game = getGame(gameId);
    if (!game) {
        // Game not found, return 404
        res.sendStatus(404);
        return;
    }

    // Get the current round of the game
    const round = game.rounds[game.currentRound];
    if (round.startedAt === -1) {
        logger.info(`new round started: ${game.currentRound + 1} for game ${game.id}`);
        round.startedAt = Date.now();
    }

    const roundNumber: number = game.currentRound + 1;
    const ends: Timestamp = round.startedAt + ROUND_TIME_MS; // round ends after 30 seconds

    res.json({
        gameId: game.id,
        roundNumber,
        placeId: round.placeId,
        points: round.points,
        ends,
    });
});

router.post('/:id/round', (req, res) => {
    const { id } = req.params;
    const { x, y } = req.body;
    if (!id) {
        res.sendStatus(404);
        return;
    }
    const game = getGame(id);
    if (!game) {
        res.sendStatus(404);
        return;
    }

    const gameRound = game.rounds[game.currentRound];

    // Round was not fetched
    if (gameRound.startedAt === -1) {
        logger.warn(`Tried to submit round without fetching before`);
        res.sendStatus(404);
        return;
    }
    const elapsed = Date.now() - gameRound.startedAt;
    logger.info(`Elapsed round for ${elapsed}ms`);

    const place: Place = places[gameRound.placeId];

    if (x === null || x === undefined || x === 'null' || x === 'undefined') {
        game.currentRound++;
        res.json({
            points: 0,
            placeX: place.x,
            placeY: place.y,
            time: elapsed,
        });
        return;
    }
    if (y === null || y === undefined || y === 'null' || y === 'undefined') {
        game.currentRound++;
        res.json({
            points: 0,
            placeX: place.x,
            placeY: place.y,
            time: elapsed,
        });
        return;
    }

    const markerX = parseInt(x);
    const markerY = parseInt(y);
    if (isNaN(markerX) || markerX < 0 || markerX > 800) {
        res.sendStatus(400);
        return;
    }
    if (isNaN(markerY) || markerY < 0 || markerY > 600) {
        res.sendStatus(400);
        return;
    }

    const pixelDistance = Math.hypot(place.x - markerX, place.y - markerY);
    const meterDistance = pixelDistance / 7; // on map 7 pixels is 1 meter

    const points = calculatePoints(meterDistance);

    gameRound.points = points;
    game.totalPoints += points;
    game.currentRound++;

    let gameEnded = game.currentRound >= 5;

    if (gameEnded) {
        res.json({
            points: points,
            placeX: place.x,
            placeY: place.y,
            meterDistance: meterDistance,
            gameEnded: true,
            totalPoints: game.totalPoints,
            time: elapsed,
        });

        game.removeAt = Date.now() + (1000 * 60 * 5); // remove after 5 minutes
        console.log(game);
        logger.info("Game Ended", id);
        return;
    }
    console.log(game);
    res.json({
        points: points,
        placeX: place.x,
        placeY: place.y,
        meterDistance: meterDistance,
        time: elapsed,
    });
});

router.post('/:id', async (req, res) => {
    const db = await getDatabase();
    if (!db) {
        logger.error("Database not working");
        res.sendStatus(500);
        return;
    }
    const { id } = req.params;
    if (!id) {
        res.sendStatus(404);
        return;
    }
    const game = getGame(id);
    if (!game) {
        res.sendStatus(404);
        return;
    }
    if (game.isSaved) {
        res.json({
            success: false,
            message: "Gra już jest zapisana"
        });
        return;
    }

    const { nickname } = req.body;
    if (!nickname) {
        res.sendStatus(404);
        return;
    }
    let nick = nickname.trimEnd().trimStart();
    if (nick.length < 4) {
        res.json({
            success: false,
            message: "Nazwa musi mieć conajmniej 4 znaki!"
        });
        return;
    }
    if (nick.length > 25) {
        res.json({
            success: false,
            message: "Nazwa nie może przekraczać 25 znaków!"
        });
        return;
    }

    logger.info("Saving score to SQLite");
    try {
        await db.run(`INSERT INTO scores
                VALUES (NULL, :name, :score)`, {
            ':name': nick,
            ':score': game.totalPoints,
        });
    } catch (e) {
        logger.error("Failed to save score", e);
        res.json({
            success: false,
            message: "Wystąpił problem po stronie serwera."
        });
        return;
    }
    logger.info("Saved");
    console.log(game.totalPoints, nick);

    game.isSaved = true;
    res.json({
        success: true,
        message: `Zapisano grę o wyniku ${game.totalPoints}`
    });
})

export default router;