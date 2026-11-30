// The address all API calls start with
export const API_BASE = "https://v2.api.noroff.dev";

// Auth: log in, register, create API key
export const API_AUTH = `${API_BASE}/auth`;
export const API_LOGIN = `${API_AUTH}/login`;
export const API_REGISTER = `${API_AUTH}/register`;
export const API_KEY_URL = `${API_AUTH}/create-api-key`;

// Auction House
export const API_AUCTION = `${API_BASE}/auction`;
export const API_LISTINGS = `${API_AUCTION}/listings`;
export const API_PROFILES = `${API_AUCTION}/profiles`;
