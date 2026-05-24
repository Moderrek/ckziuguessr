import {Router} from 'express';
import { getDatabase} from "../database";

type LeaderboardEntry = {
  nickname: string;
  score: number;
}

async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const db = await getDatabase();
  if (!db)
    return [];
  const result = await db.all("SELECT name `nickname`, score FROM leaderboard") as LeaderboardEntry[];
  console.log("Leaderboard", result);
  return result;
}

const router = Router();

router.get('/', async (req, res) => {
  const leaderboard = await getLeaderboard();
  res.json(leaderboard);
});

export default router;