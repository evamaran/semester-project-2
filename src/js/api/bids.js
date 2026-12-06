import { API_LISTINGS } from "./constants.js";
import { apiRequest } from "./request.js";

/**
 * Places a bid on a listing. The user must be logged in.
 * @param {string} id - The listing ID.
 * @param {number} amount - The number of credits to bid.
 * @returns {Promise<{data: Object, meta: Object}>} The updated listing.
 * @throws {Error} If the API request fails (e.g. bid too low or not enough credits).
 */
export async function placeBid(id, amount) {
  return apiRequest(`${API_LISTINGS}/${id}/bids`, {
    method: "POST",
    body: JSON.stringify({ amount }),
  });
}
