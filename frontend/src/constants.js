// NOTE: This file is used to store constants that are used throughout the application.
// NOTE: The API URL is loaded from environment variables (.env file)

// API URL from environment variables
// Default to localhost if not set
export const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:80";
