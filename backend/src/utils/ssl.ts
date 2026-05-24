import express from 'express';
import logger from "./logger";
import fs from "fs";
import path from "path";
import * as https from "node:https";

export function serveHTTP(app: express.Express, port: number, IP: string) {
    logger.info("Creating HTTP server...");
    app.listen(port, IP, (error) => {
        if (error) {
            logger.error("Failed to listen HTTP on port:" + port);
            return;
        }
        logger.info(`Listening HTTP on: http://${IP}:${port}/`);
    });
}

export function serveHTTPS(app: express.Express, port: number, IP: string, keyPath: string, certPath: string) {
    const keyfspath = path.resolve(__dirname, '../..', keyPath);
    const certfspath = path.resolve(__dirname, '../..', certPath);
    if (!fs.existsSync(keyfspath)) {
        logger.error("Cannot find key for HTTPS, cancelled serving HTTPS: ", keyPath);
        return;
    }
    if (!fs.existsSync(certfspath)) {
        logger.error("Cannot find certificate for HTTPS, cancelled serving HTTPS", certPath);
        return;
    }

    const options = {
        key: fs.readFileSync(keyfspath),
        cert: fs.readFileSync(certfspath),
    };

    logger.info("Creating HTTPS server...");
    // @ts-ignore
    https.createServer(options, app).listen(port, IP, (error) => {
        if (error) {
            logger.error("Failed to listen HTTP on port:" + port);
            return;
        }
        logger.info(`Listening HTTPS on: https://${IP}:${port}/`);
    });
}