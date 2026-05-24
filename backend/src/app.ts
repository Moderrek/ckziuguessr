import express from 'express';
import {json} from 'express';
import cors from 'cors';
import leaderboardRoutes from "./routes/leaderboardRoutes";
import gameRoutes from "./routes/gameRoutes";
import resourceRoutes from "./routes/resourceRoutes";
import path from "path";

export function createApp(websiteRootDir: string): express.Express {
  const app = express();

  // Removes header X-Powered-By: Express
  app.disable('x-powered-by');

  // Middlewares
  app.use(json());
  app.use(cors());

  app.use('/api/leaderboard', leaderboardRoutes);
  app.use('/api/game', gameRoutes);
  app.use('/api/resource', resourceRoutes);

  const htmlFile = path.join(websiteRootDir, 'index.html');
  app.use(express.static(websiteRootDir));
  app.get('/*splat', (req, res) => res.sendFile(htmlFile));

  return app;
}