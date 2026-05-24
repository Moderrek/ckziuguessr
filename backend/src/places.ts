import fs from "fs";
import path from "path";

export interface PlaceMeta {
    id?: string;
    name: string;
    x: number;
    y: number;
    enabled?: boolean;
    file: string;
}

export interface Place extends PlaceMeta {
    folder: string;
    metaPath: string;
    filePath: string;
};

const placesDir: string = path.join(__dirname, "..", "data", "places");

function readJson<T>(filePath: string): T {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

function loadPlace(folderName: string): Place | null {
    const folderPath = path.join(placesDir, folderName);
    const metaPath = path.join(folderPath, "meta.json");

    if (!fs.existsSync(metaPath)) {
        console.error(`Missing meta.json in folder: ${folderName}`);
        return null;
    }

    const meta = readJson<PlaceMeta>(metaPath);

    if (!meta.name || typeof meta.x !== "number" || typeof meta.y !== "number" || !meta.file) {
        console.error(`Invalid meta.json in folder: ${folderName}`);
        return null;
    }

    const enabled = meta.enabled ?? true;
    if (!enabled) {
        console.info(`Place disabled in meta.json, skipping: ${folderName}`);
        return null;
    }

    const filePath = path.join(folderPath, meta.file);
    if (!fs.existsSync(filePath)) {
        console.error(`Image file not found for place: ${folderName}, expected at: ${filePath}`);
        return null;
    }
    if (!meta.id) {
        meta.id = folderName.toLocaleLowerCase().replace(/\s+/g, '_');
    }

    return {
        ...meta,
        enabled,
        folder: folderName,
        metaPath,
        filePath,
    };
}

function loadPlaces(): Place[] {
    if (!fs.existsSync(placesDir)) {
        console.error(`Places directory not found: ${placesDir}`);
        return [];
    }

    return fs
        .readdirSync(placesDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((dir) => loadPlace(dir.name))
        .filter((place): place is Place => place !== null);
}

export const places: Place[] = (() => {
    const loadedPlaces = loadPlaces();
    if (loadedPlaces.length === 0) {
        throw new Error("No valid places loaded. Please check the data/places directory.");
    } else {
        console.info(`Loaded ${loadedPlaces.length} places successfully.`);
    }
    console.debug("Loaded places:", loadedPlaces);
    return loadedPlaces;
})();
