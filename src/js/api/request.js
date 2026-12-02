import { load } from "../utils/storage.js";

/**
 * Sends a request to Noroff API with stored credentials.
 * @param {string} url - The URL to request.
 * @param {Object} [options={}] - Fetch options (e.g. method, body).
 * @returns {Promise<Object|null>} The response data, or null for a 204 response.
 * @throws {Error} If the API responds with an error status/message.
 */
export async function apiRequest(url, options = {}) {
  // Set up the request headers.
  const headers = new Headers(options.headers);
  // Expect JSON responses.
  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  // Add authentication token.
  const token = load("token");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Add API key if one is stored.
  const apiKey = load("apiKey");
  if (apiKey) {
    headers.set("X-Noroff-API-Key", apiKey);
  }

  // Send the API request.
  const response = await fetch(url, { ...options, headers });

  // Return null if response has no content.
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  // Throw an error if the request failed.
  if (!response.ok) {
    const apiMessage = data?.errors?.[0]?.message || data?.message;
    throw new Error(
      apiMessage || `API request failed with status ${response.status}.`,
    );
  }

  return data;
}
