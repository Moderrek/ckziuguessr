import {Router} from 'express';

type LeaderboardEntry = {
  nickname: string;
  score: number;
}

function getLeaderboard(): LeaderboardEntry[] {
  return [
    {
      nickname: "MODERR",
      score: 500
    }, {
      nickname: "Dorsz",
      score: 500
    }, {
      nickname: "XiKo",
      score: 500
    }, {
      nickname: "Avbbc",
      score: 500
    }, {
      nickname: "Dokuc",
      score: 500
    }
  ];
}

const router = Router();

router.get('/', (req, res) => {
  res.json(getLeaderboard());
});

export default router;