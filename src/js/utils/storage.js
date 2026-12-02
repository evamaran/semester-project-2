/**
 * Saves a value in localStorage as JSON.
 * @param {string} key - The name to store the value under.
 * @param {*} value - The value to save.
 */
export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/**
 * Loads a value from localStorage and parses it as JSON.
 * @param {string} key - The name of the value to load.
 * @returns {*} The parsed value or null if not found or readable.
 */
export function load(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    // If stored value can't be read, return null instead of the page crashing.
    return null;
  }
}

/**
 * Removes a value from localStorage.
 * @param {string} key - The name of the value to remove.
 */
export function remove(key) {
  localStorage.removeItem(key);
}
