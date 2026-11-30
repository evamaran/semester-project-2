const NOROFF_EMAIL_DOMAIN = "@stud.noroff.no";

/**
 * Checks if the email address is a Noroff student email address.
 * @param {string} email - The email address to validate.
 * @returns {boolean} True if the email ends with @stud.noroff.no, false otherwise.
 */
export function isValidEmail(email) {
  return email.endsWith(NOROFF_EMAIL_DOMAIN);
}

/**
 * Checks if the username contains only letters, numbers, and underscores.
 * @param {string} name - The username to validate.
 * @returns {boolean} True if the username matches criteria, false otherwise.
 */
export function isValidUsername(name) {
  return /^[A-Za-z0-9_]+$/.test(name);
}

/**
 * Checks if the password is at least 8 characters long.
 * @param {string} password - The password to validate.
 * @returns {boolean} True if the password has at least 8 characters, false otherwise.
 */
export function isValidPassword(password) {
  return password.length >= 8;
}
