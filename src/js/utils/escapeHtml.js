/**
 * Makes text safe to put inside HTML, so tags in it are shown as text, not run.
 * @param {string} text - Text from the API (titles, descriptions, names).
 * @returns {string} The safe text.
 */
export function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
