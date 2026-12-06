const ONE_DAY = 24 * 60 * 60 * 1000; // in milliseconds

/**
 * Turns an end date into short "time left" text.
 * @param {string} endsAt - The end date from the API.
 * @returns {string} For example "6 days left", "5 hours left" or "Ended".
 */
export function timeLeft(endsAt) {
  const msLeft = new Date(endsAt) - new Date();
  if (msLeft <= 0) return "Ended";

  const minutes = Math.floor(msLeft / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days >= 1) return `${days} ${days === 1 ? "day" : "days"} left`;
  if (hours >= 1) return `${hours} ${hours === 1 ? "hour" : "hours"} left`;
  return `${minutes} min left`;
}

/**
 * Checks if an auction ends within the next 24 hours.
 * @param {string} endsAt - The end date from the API.
 * @returns {boolean} True if the auction is ending soon.
 */
export function isEndingSoon(endsAt) {
  const msLeft = new Date(endsAt) - new Date();
  return msLeft > 0 && msLeft < ONE_DAY;
}

/**
 * Checks if a listing was created within the last 24 hours.
 * @param {string} created - The created date from the API.
 * @returns {boolean} True if the listing is new.
 */
export function isJustListed(created) {
  return new Date() - new Date(created) < ONE_DAY;
}

/**
 * Turns a date into short "time ago" text.
 * @param {string} date - A date from the API.
 * @returns {string} For example "just now", "5 min ago", "2 hours ago" or "3 days ago".
 */
export function timeAgo(date) {
  const minutes = Math.floor((new Date() - new Date(date)) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;

  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}
