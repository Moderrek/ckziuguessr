import {API_URL} from "@/constants";
import axios from "axios";

export const createGame = async () => {
  const response = await axios.get(`${API_URL}/api/game/new`);

  return response.data.gameId;
}

export const fetchCurrentRound = async (gameId) => {
  const response = await axios.get(`${API_URL}/api/game/${gameId}/round`);

  return response.data;
}

export const submitCurrentRound = async (gameId, markerX, markerY) => {
  const response = await axios.post(`${API_URL}/api/game/${gameId}/round`, {
    x: markerX,
    y: markerY
  });

  return response.data;
}