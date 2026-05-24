import { Router } from 'express';
import { getDatabase } from "../database";
import logger from '../utils/logger';

type LeaderboardEntry = {
    nickname: string;
    score: number;
}

async function getLeaderboard(): Promise<LeaderboardEntry[]> {
    const db = await getDatabase();
    if (!db) {
        logger.warn("Database not available, returning empty leaderboard");
        return [];
    }
    
    const SQL = "SELECT name `nickname`, score FROM leaderboard";
    const entries = await db.all(SQL) as LeaderboardEntry[];
    
    return entries;
}

const router = Router();

router.get('/', async (req, res) => {
    const leaderboard = await getLeaderboard();

    res.json(leaderboard);
});

export default router;