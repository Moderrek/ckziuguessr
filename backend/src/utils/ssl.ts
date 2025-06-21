import express from 'express';
import logger from "./logger";

export function serveHTTP(app: express.Express, port: number, IP: string) {
  app.listen(port, IP, (error) => {
    if (error) {
      logger.error("Failed to listen HTTP on port:" + port);
      return;
    }
    logger.info(`Listening HTTP on: http://${IP}:${port}/`);
  });
}

