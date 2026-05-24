import { serveHTTP, serveHTTPS } from "./utils/ssl";
import { createApp } from "./app";
import path from "path";
import { setInterval } from "timers";
import { validateGames } from "./game";
import { getDatabase } from "./database";
import { Database } from "sqlite";

// server.ts - entry point for the server application
// This file sets up the HTTP server and more.

const IP: string = process.env.IP ?? "127.0.0.1";
const SERVER_MODE: string = (process.env.SERVER_MODE ?? "both").toLowerCase();
const HTTP_PORT: number = parseInt(process.env.HTTP_PORT ?? "80");
const HTTPS_PORT: number = parseInt(process.env.HTTPS_PORT ?? "443");

// The directory where static files are located
const publicDir = path.join(__dirname, '..', 'public');

// Create the application instance
const app = createApp(publicDir);

// Start the HTTP and HTTPS servers
if (SERVER_MODE === "http" || SERVER_MODE === "both") {
    serveHTTP(app, HTTP_PORT, IP);
}
if (SERVER_MODE === "https" || SERVER_MODE === "both") {
    serveHTTPS(app, HTTPS_PORT, IP, 'ssl/ckziuguessr.key', 'ssl/ckziuguessr.pem');
}

// Set up a periodic task to validate games every minute
setInterval(validateGames, 1000 * 60); // every minute

// For testing purposes, we can log the database connection
getDatabase().then((db: Database) => {
    console.log("Database connection established successfully.");
});