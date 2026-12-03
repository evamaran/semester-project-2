import { API_PROFILES } from "./constants.js";
import { apiRequest } from "./request.js";

/**
 * Gets a profile from the API, including credits.
 * @param {string} name - The profile name.
 * @returns {Promise<Object>} The profile data.
 * @throws {Error} If the API request fails.
 */
export async function getProfile(name) {
  const response = await apiRequest(`${API_PROFILES}/${name}`);
  return response.data;
}
