const express = require('express');
const {json} = require('express');
const cors = require('cors');

const {v4: uuidv4} = require('uuid');

const path = require('path');
const fs = require('fs');

const https = require('https');

const places = require('./data/places.json');
console.log("Places loaded: ", places.length);

function isPlaceIdValid(placeId) {
  if (typeof placeId !== 'number') return false;
  return !(placeId < 0 || placeId >= places.length);
}

const games = new Map();
const rounds = new Map();

function randomPlaceIdx() {
  return Math.floor(Math.random() * places.length);
}


function createApp(websiteRootDir) {
  const app = express();

  // Parsing json
  app.use(json());

  // CORS
  app.use(cors());

  const htmlFile = path.join(websiteRootDir, 'index.html');

  app.get('/api/leaderboard', (req, res) => {
    res.json([
      {
        "nickname": "MODERR",
        "score": Math.floor(25000 * Math.random())
      },
      {
        "nickname": "MODERR",
        "score": Math.floor(25000 * Math.random())
      },
      {
        "nickname": "MODERR",
        "score": Math.floor(25000 * Math.random())
      },
      {
        "nickname": "MODERR",
        "score": Math.floor(25000 * Math.random())
      },
      {
        "nickname": "MODERR",
        "score": Math.floor(25000 * Math.random())
      }
    ]);
  });

  app.get('/api/game/new', (req, res) => {
    const gameId = uuidv4();

    // Create 5 random rounds
    let rounds = [];
    for (let i = 0; i < 5; i++) {
      rounds.push({
        id: randomPlaceIdx(),
        points: 0
      });
    }

    const game = {
      id: gameId,
      userIp: req.connection.remoteAddress || 'unknown',
      rounds: rounds,
      currentRound: 0,
      totalPoints: 0
    };

    games.set(gameId, game);

    console.log('Game created: ' + gameId);
    console.log(game);

    res.json({
      gameId: gameId,
    });
  });

  app.get('/api/game/:gameId/round', (req, res) => {
    const {gameId} = req.params;

    // Does game exists?
    if (!games.has(gameId)) {
      res.sendStatus(404);
      return;
    }
    const game = games.get(gameId);

    res.json({
      roundNumber: game.currentRound + 1,
      ...game.rounds[game.currentRound]
    });
  });

  app.post('/api/game/:gameId/round', (req, res) => {
    const {gameId} = req.params;
    const {x, y} = req.body;

    // Does game exists?
    if (!games.has(gameId)) {
      res.sendStatus(404);
      return;
    }
    const game = games.get(gameId);
    const gameRound = game.rounds[game.currentRound];
    const place = places[gameRound.id];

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
    }
    if (isNaN(markerY) || markerY < 0 || markerY > 600) {
      res.sendStatus(400);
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

      games.delete(gameId);
      console.log("Game Deleted: ", gameId);
      return;
    }
    res.json({
      points: points,
      placeX: place.x,
      placeY: place.y,
      meterDistance: meterDistance,
    });
  });

  // Serve round image
  app.get('/api/places/:idx', (req, res) => {
    const idx = parseInt(req.params.idx);
    if (isNaN(idx) || idx < 0 || idx >= places.length) {
      return res.status(404).send('Place not found');
    }
    const place = places[idx];
    const filePath = path.join(__dirname, 'images', place.file);
    if (!fs.existsSync(filePath)) {
      return res.status(404).send('Image not found');
    }
    res.sendFile(filePath);
  });

  // Serve website dir
  app.use(express.static(websiteRootDir));

  // Serve html file for every other request
  app.get('/*splat', (req, res) => {
    res.sendFile(htmlFile);
  });

  return app;
}

function readSSLKeys(key_filepath, cert_filepath) {
  const key_content = fs.readFileSync(key_filepath);
  const cert_content = fs.readFileSync(cert_filepath);

  return {
    key: key_content,
    cert: cert_content
  };
}

function doesSSLKeysExists(key_filepath, cert_filepath) {
  return fs.existsSync(key_filepath) && fs.existsSync(cert_filepath);
}

function serveHTTP(app, port, IP) {
  app.listen(port, IP, (error) => {
    if (error) {
      console.error(`ERROR: starting server:`, error);
      return;
    }
    console.log(`INFO: Listening on http://${IP}:${port}/`);
  });
}

function serveHTTPS(app, port, IP, sslKeys) {
  https.createServer(sslKeys, app).listen(port, IP, (error) => {
    if (error) {
      console.error(`ERROR: starting secure server:`, error);
      return;
    }
    console.log(`INFO: Listening on https://${IP}:${port}/`);
  });
}

function main() {
  const dir = path.join(__dirname, 'public');
  console.log(`App Dir: `, dir);
  const app = createApp(dir);
  serveHTTP(app, 80, '127.0.0.1');
  if (doesSSLKeysExists("prv.key", "pub.csr")) {
    sslKeys = readSSLKeys("prv.key", "pub.csr");
    serveHTTPS(app, 443, '127.0.0.1', sslKeys);
  }
}

try {
  main();
} catch (err) {
  console.error(err);
}
