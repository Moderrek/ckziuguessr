import { API_URL } from "@/constants";
import axios from "axios";

/**
 * Sends a request to the backend to create a new game and returns the game ID.
 * 
 * @returns {Promise<string>} The ID of the newly created game.
 * @throws {Error} If the request fails or the response is invalid.
 */
export const createGame = async () => {
    const response = await axios.get(`${API_URL}/api/game/new`);

    return response.data.gameId;
}

/**
 * Sends a request to the backend to fetch the current round information for a given game ID.
 * 
 * @param {string} gameId - The ID of the game to fetch the current round for.
 * @returns {Promise<Object>} An object containing the current round information, including the marker's X and Y coordinates.
 * @throws {Error} If the request fails or the response is invalid.
 */
export const fetchCurrentRound = async (gameId) => {
    const response = await axios.get(`${API_URL}/api/game/${gameId}/round`);

    return response.data;
}

/**
 * Sends a request to the backend to submit the current round information for a given game ID.
 * 
 * @param {string} gameId - The ID of the game to submit the current round for.
 * @param {number} markerX - The X coordinate of the marker. Integer between 0 and 800.
 * @param {number} markerY - The Y coordinate of the marker. Integer between 0 and 600.
 * @returns {Promise<Object>} An object containing the result of the submission.
 * @throws {Error} If the request fails or the response is invalid.
 */
export const submitCurrentRound = async (gameId, markerX, markerY) => {
    const response = await axios.post(`${API_URL}/api/game/${gameId}/round`, {
        x: markerX,
        y: markerY
    });

    return response.data;
}