import { Router } from 'express';
import places from "../../data/places.json";
import path from "path";
import fs from "fs";
import logger from "../utils/logger";

const router = Router();

router.get('/:placeId', (req, res) => {
    // Input
    const idx = parseInt(req.params.placeId);
    if (isNaN(idx) || idx < 0 || idx >= places.length) {
        res.status(404).send('Place not found');
        return;
    }

    const place = places[idx];

    const filePath = path.join(__dirname, '..', '..', 'images', place.file);
    if (!fs.existsSync(filePath)) {
        logger.error(`Tried to send file which doesn't exist: ${filePath} for place ${idx}`);
        res.status(404).send('Image not found');
        return;
    }

    logger.info(`Sending image for place: ${place.name}`);

    // I assume the photos dont change
    res.set('Last-Modified', fs.statSync(filePath).mtime.toUTCString());
    res.set('Cache-Control', 'public, max-age=31536000, immutable'); // 1 year

    res.sendFile(filePath);
})

export default router;