import { API_LISTINGS } from "./constants.js";
import { apiRequest } from "./request.js";

/**
 * Gets active listings from the API.
 * @param {Object} [options={}] - What to load.
 * @param {number} [options.page=1] - The page number to load.
 * @param {string} [options.category=""] - Category tag to filter by, e.g. "books". Empty means all.
 * @param {string} [options.sort="newest"] - "newest" or "ending".
 * @returns {Promise<{data: Object[], meta: Object}>} The listings and paging info.
 * @throws {Error} If the API request fails.
 */
export async function getListings({
  page = 1,
  category = "",
  sort = "newest",
} = {}) {
  const params = new URLSearchParams({
    _active: "true", // only auctions that haven't ended
    _bids: "true", // include bids, so we can show the current bid
    _seller: "true", // include seller name and avatar
    limit: "12",
    page: String(page),
  });

  // Sort order
  if (sort === "ending") {
    params.set("sort", "endsAt");
    params.set("sortOrder", "asc"); // ends first at the top
  } else {
    params.set("sort", "created");
    params.set("sortOrder", "desc"); // newest first
  }

  // Only add _tag if a category is chosen
  if (category) {
    params.set("_tag", category);
  }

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

/**
 * Gets one listing by its ID, with seller and bids included.
 * @param {string} id - The listing ID from the URL.
 * @returns {Promise<{data: Object, meta: Object}>} The listing.
 * @throws {Error} If the API request fails.
 */
export async function getListing(id) {
  const params = new URLSearchParams({
    _bids: "true", // include bids for bid history and current bid
    _seller: "true", // include seller name and avatar
  });

  return apiRequest(`${API_LISTINGS}/${id}?${params}`);
}

/**
 * Creates a new listing. The user must be logged in.
 * @param {Object} listing - The listing to create.
 * @param {string} listing.title - The title (required).
 * @param {string} [listing.description] - The description.
 * @param {string[]} [listing.tags] - Tags, e.g. ["clothes", "Like new"].
 * @param {Object[]} [listing.media] - Images as { url, alt }.
 * @param {string} listing.endsAt - When the auction ends, as an ISO date string.
 * @returns {Promise<{data: Object, meta: Object}>} The new listing.
 * @throws {Error} If the API request fails.
 */
export async function createListing(listing) {
  return apiRequest(API_LISTINGS, {
    method: "POST",
    body: JSON.stringify(listing),
  });
}

/**
 * Updates a listing. Only the owner can do this.
 * The end date can't be changed.
 * @param {string} id - The listing ID.
 * @param {Object} listing - The new values (title, description, tags, media).
 * @returns {Promise<{data: Object, meta: Object}>} The updated listing.
 * @throws {Error} If the API request fails.
 */
export async function updateListing(id, listing) {
  return apiRequest(`${API_LISTINGS}/${id}`, {
    method: "PUT",
    body: JSON.stringify(listing),
  });
}

/**
 * Deletes a listing. Only the owner can do this.
 * @param {string} id - The listing ID.
 * @returns {Promise<null>} Nothing (the API answers with 204 No Content).
 * @throws {Error} If the API request fails.
 */
export async function deleteListing(id) {
  return apiRequest(`${API_LISTINGS}/${id}`, { method: "DELETE" });
}
