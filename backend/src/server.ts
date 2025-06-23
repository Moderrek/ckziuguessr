import {serveHTTP, serveHTTPS} from "./utils/ssl";
import {createApp} from "./app";
import path from "path";
import {setInterval} from "timers";
import {validateGames} from "./game";
import {getDatabase} from "./db";
import {Database} from "sqlite";

const IP: string = '127.0.0.1';

const publicDir = path.join(__dirname, '..', 'public');
const app = createApp(publicDir);

serveHTTP(app, 80, IP);
serveHTTPS(app, 443, IP, 'ssl/ckziuguessr.key', 'ssl/ckziuguessr.pem');

setInterval(() => {
  validateGames();
}, 1000 * 60); // every minute

getDatabase().then((db: Database) => {
  console.log(db);
});