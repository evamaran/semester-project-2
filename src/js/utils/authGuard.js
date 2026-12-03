import { load } from "./storage.js";

/**
 * Sends the user to the login page if they are not logged in.
 * Use at the top of pages that only logged-in students can see.
 * @returns {boolean} True if the user is logged in.
 */
export function requireLogin() {
  if (load("token")) {
    return true;
  }

  window.location.href = `${import.meta.env.BASE_URL}auth/`;
  return false;
}
