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

/**
 * Gets all listings made by a profile, newest first, with bids included.
 * @param {string} name - The profile name.
 * @returns {Promise<{data: Object[], meta: Object}>} The listings.
 * @throws {Error} If the API request fails.
 */
export async function getProfileListings(name) {
  const params = new URLSearchParams({
    _bids: "true", // to show the current bid and hide delete when there are bids
    sort: "created",
    sortOrder: "desc",
  });

  return apiRequest(`${API_PROFILES}/${name}/listings?${params}`);
}
