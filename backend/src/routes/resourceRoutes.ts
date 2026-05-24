import { Router } from "express";
import fs from "fs";
import logger from "../utils/logger";
import { Place, places } from "../places";
import { assert } from "console";

const router = Router();

router.get('/:placeId', (req, res) => {
    // Retrieve passed place id from the request parameters
    const placeId: number = parseInt(req.params.placeId);
    if (!isPlaceIdValid(req.params.placeId)) {
        res.status(404).send('Place not found');
        return;
    }

    // Find the place with the given id
    const place: Place = places[placeId];
    assert(place, `Place with id ${placeId} not found in places array`);

    // Check if the image file exists
    if (!fs.existsSync(place.filePath)) {
        logger.error(`Tried to send file which doesn't exist: ${place.filePath} for place ${placeId}`);
        res.status(404).send('Image Not Found');
        return;
    }

    logger.info(`sending image for place: ${place.name}`);

    // I assume the photos dont change.
    res.set('Last-Modified', fs.statSync(place.filePath).mtime.toUTCString());
    res.set('Cache-Control', 'public, max-age=31536000, immutable'); // 1 year

    res.sendFile(place.filePath);
});

function isPlaceIdValid(placeId: string): boolean {
    const id = parseInt(placeId);
    return !isNaN(id) && id >= 0 && id < places.length;
}

export default router;

