/**
 * Shows a message to the user in the given element.
 * @param {HTMLElement} element - The element to show the message in.
 * @param {string} text - The message text.
 * @param {"error"|"success"} [type="error"] - The message type, which decides the colour.
 */
export function showMessage(element, text, type = "error") {
  element.textContent = text;
  element.classList.remove("hidden");
  element.classList.toggle("text-error", type === "error");
  element.classList.toggle("text-success", type === "success");
}
