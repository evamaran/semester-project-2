import { escapeHtml } from "../utils/escapeHtml.js";

/**
 * Shows a confirm dialog and waits for the user's answer.
 * Esc or Cancel counts as "no".
 * @param {Object} options - What the dialog says.
 * @param {string} options.title - The heading.
 * @param {string} options.message - The text under the heading.
 * @param {string} [options.confirmText="Delete"] - Text on the red button.
 * @returns {Promise<boolean>} True if the user clicked the red button.
 */
export function confirmModal({ title, message, confirmText = "Delete" }) {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className =
      "m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-6 text-text backdrop:bg-black/50";
    dialog.setAttribute("aria-labelledby", "modalTitle");

    dialog.innerHTML = `
      <h2 id="modalTitle" class="font-heading text-xl font-bold">${escapeHtml(title)}</h2>
      <p class="mt-2 text-sm text-text-muted">${escapeHtml(message)}</p>
      <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" data-answer="no"
          class="min-h-11 rounded-lg border border-border px-5 font-semibold hover:bg-subtle">
          Cancel
        </button>
        <button type="button" data-answer="yes"
          class="min-h-11 rounded-lg bg-error px-5 font-semibold text-on-primary hover:opacity-90">
          ${escapeHtml(confirmText)}
        </button>
      </div>
    `;

    // Both buttons close the dialog and pass their answer along
    dialog.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () =>
        dialog.close(button.dataset.answer),
      );
    });

    // Runs on every close (buttons and Esc). Esc gives an empty answer = no.
    dialog.addEventListener("close", () => {
      resolve(dialog.returnValue === "yes");
      dialog.remove();
    });

    document.body.append(dialog);
    dialog.showModal(); // focus starts on Cancel, the safe choice
  });
}
