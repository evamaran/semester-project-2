import { API_REGISTER, API_LOGIN } from "./constants.js";
import { apiRequest } from "./request.js";
import { save, remove } from "../utils/storage.js";

/**
 * Registers a new user via the API.
 * @param {string} name - The user's name/username.
 * @param {string} email - The user's email address.
 * @param {string} password - The user's password.
 * @returns {Promise<Object>} The registered user profile.
 * @throws {Error} If the API request fails.
 */
export async function register(name, email, password) {
  const response = await apiRequest(API_REGISTER, {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

  return response.data;
}

/**
 * Logs in a user via the API and saves session data to storage.
 * @param {string} email - The user's email address.
 * @param {string} password - The user's password.
 * @returns {Promise<Object>} The logged-in user profile.
 * @throws {Error} If the API request fails.
 */
export async function login(email, password) {
  const response = await apiRequest(API_LOGIN, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  // Save the token one place and the rest of the user data wihtout the token in another place.
  const { accessToken, ...user } = response.data;
  save("token", accessToken);
  save("user", user);

  return user;
}

/**
 * Logs out the user by removing saved token and user data.
 */
export function logout() {
  remove("token");
  remove("user");
}
