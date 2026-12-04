import { API_LISTINGS } from "./constants.js";
import { apiRequest } from "./request.js";

/**
 * Gets active listings from the API, newest first.
 * @param {number} [page=1] - The page number to load.
 * @returns {Promise<{data: Object[], meta: Object}>} The listings and paging info.
 * @throws {Error} If the API request fails.
 */
export async function getListings(page = 1) {
  const params = new URLSearchParams({
    _active: "true", // only auctions that haven't ended
    _bids: "true", // include bids, so we can show the current bid
    _seller: "true", // include seller name and avatar
    sort: "created",
    sortOrder: "desc", // newest first
    limit: "12",
    page: String(page),
  });

  return apiRequest(`${API_LISTINGS}?${params}`);
}

/**
 * Searches for listings based on query.
 * @param {string} query - The search query.
 * @param {number} [page=1] - The page number to load.
 * @returns {Promise<{data: Object[], meta: Object}>} The search results and info.
 */
export async function searchListings(query, page = 1) {
  const params = new URLSearchParams({
    q: query,
    _bids: "true",
    _seller: "true",
    sort: "created",
    sortOrder: "desc",
    limit: "12",
    page: String(page),
  });

  return apiRequest(`${API_LISTINGS}/search?${params}`);
}
