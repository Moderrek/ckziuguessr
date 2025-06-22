import {Router} from 'express';
import {calculatePoints, createGame, deleteGame, getGame} from "../game";
import logger from "../utils/logger";
import places from "../../data/places.json";
import {MAX_POINTS_PER_ROUND} from "@/src/constants";

const router = Router();

router.get('/new', (req, res) => {
  const game = createGame();

  logger.info('Created new game.');
  console.log(game);

  res.json({
    gameId: game.id
  });
});

router.get('/:id', (req, res) => {
  const gameId = req.params.id;
  if (!gameId) {
    res.sendStatus(404);
    return;
  }
  const game = getGame(gameId);
  if (!game) {
    res.sendStatus(404);
    return;
  }

  res.json({
    gameId: game.id,
    totalPoints: game.totalPoints
  });
});

router.get('/:id/round', (req, res) => {
  const gameId = req.params.id;
  if (!gameId) {
    res.sendStatus(404);
    return;
  }
  const game = getGame(gameId);
  if (!game) {
    res.sendStatus(404);
    return;
  }

  const round = game.rounds[game.currentRound];
  if (round.startedAt === -1) {
    logger.info(`New round started`);
    round.startedAt = Date.now();
  }

  res.json({
    gameId: game.id,
    roundNumber: game.currentRound + 1,
    placeId: round.placeId,
    points: round.points,
    ends: round.startedAt + 30000,
  });
});

router.post('/:id/round', (req, res) => {
  const {id} = req.params;
  const {x, y} = req.body;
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

  const place = places[gameRound.placeId];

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

  console.log(game);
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

    logger.info("Game Ended", id);
    return;
  }
  res.json({
    points: points,
    placeX: place.x,
    placeY: place.y,
    meterDistance: meterDistance,
    time: elapsed,
  });
});

router.post('/:id', (req, res) => {
  const {id} = req.params;
  if (!id) {
    res.sendStatus(404);
    return;
  }
  const game = getGame(id);
  if (!game) {
    res.sendStatus(404);
    return;
  }
  const {nickname} = req.body;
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

  console.log(game.totalPoints, nick);
  res.json({
    success: true,
    message: `Zapisano grę o wyniku ${game.totalPoints}`
  });
})

export default router;