import {Router} from 'express';
import {createGame, deleteGame, getGame} from "../game";
import logger from "../utils/logger";
import places from "../../data/places.json";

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
  res.json({
    gameId: game.id,
    placeId: round.place_id,
    points: round.points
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
  const place = places[gameRound.place_id];

  if (x === null || x === undefined || x === 'null' || x === 'undefined') {
    game.currentRound++;
    res.json({
      points: 0,
      placeX: place.x,
      placeY: place.y,
    });
    return;
  }
  if (y === null || y === undefined || y === 'null' || y === 'undefined') {
    game.currentRound++;
    res.json({
      points: 0,
      placeX: place.x,
      placeY: place.y,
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
  const meterDistance = pixelDistance / 7;
  const points = Math.min(5000, Math.ceil(5000 * Math.exp(-((meterDistance - 2) / 13))));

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
      totalPoints: game.totalPoints
    });

    deleteGame(id);
    logger.info("Game Deleted", id);
    return;
  }
  res.json({
    points: points,
    placeX: place.x,
    placeY: place.y,
    meterDistance: meterDistance,
  });
});


export default router;