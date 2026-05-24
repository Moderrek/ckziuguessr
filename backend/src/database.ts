import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import logger from "./utils/logger";

let db: Database | undefined;

logger.info("Starting db");
const dbPromise = open({
    filename: 'database.db',
    driver: sqlite3.Database
}).then(async (d) => {
    db = d;
    logger.info("Openned db");

    await d.run(`
      CREATE TABLE IF NOT EXISTS scores
      (
          id    INTEGER PRIMARY KEY AUTOINCREMENT,
          name  TEXT NOT NULL,
          score INT  NOT NULL
      )
  `)
    await d.run(`
   CREATE VIEW IF NOT EXISTS
    leaderboard AS
   SELECT 
    name, score
   FROM
    scores
   ORDER BY score DESC LIMIT 5
  `);

    return d;
});

export async function getDatabase(): Promise<Database> {
    return db ?? await dbPromise;
}