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

/**
 * Updates the logged-in student's profile.
 * @param {string} name - The profile name.
 * @param {Object} changes - What to change: bio, avatar { url, alt } and/or banner { url, alt }.
 * @returns {Promise<Object>} The updated profile.
 * @throws {Error} If the API request fails (e.g. a broken image link).
 */
export async function updateProfile(name, changes) {
  const response = await apiRequest(`${API_PROFILES}/${name}`, {
    method: "PUT",
    body: JSON.stringify(changes),
  });
  return response.data;
}

/**
 * Gets all bids made by a profile, newest first, with the listing included.
 * @param {string} name - The profile name.
 * @returns {Promise<{data: Object[], meta: Object}>} The bids.
 * @throws {Error} If the API request fails.
 */
export async function getProfileBids(name) {
  const params = new URLSearchParams({
    _listings: "true", // include the listing each bid was made on
    sort: "created",
    sortOrder: "desc",
  });

  return apiRequest(`${API_PROFILES}/${name}/bids?${params}`);
}
