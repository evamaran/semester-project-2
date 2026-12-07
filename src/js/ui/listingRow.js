import { timeLeft } from "../utils/time.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { diamondIcon } from "./icons.js";

const BASE = import.meta.env.BASE_URL;

// Simple outline icons. Can be swapped for the Basil icons later.
const pencilIcon = `<svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg>`;
const trashIcon = `<svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>`;

/**
 * Builds the bid line, e.g. "Current bid: 30", "Winning bid: 30" or "No bids yet".
 * @param {Object} listing - A listing from the API.
 * @returns {string} The bid text.
 */
function bidText(listing) {
  const bids = listing.bids ?? [];
  if (!bids.length) return "No bids yet";

  const highest = Math.max(...bids.map((bid) => bid.amount));
  const hasEnded = new Date(listing.endsAt) <= new Date();
  return `${hasEnded ? "Winning bid" : "Current bid"}: ${highest}`;
}

/**
 * Builds one compact listing row for the profile page.
 * @param {Object} listing - A listing from the API.
 * @param {Object} [options={}] - Extra settings.
 * @param {boolean} [options.showActions=false] - Show the edit and delete icons (own listings).
 * @param {number|null} [options.myBid=null] - My highest bid. If set, shows "Your bid" instead of the current bid.
 * @returns {string} The row HTML (an <li>).
 */
export function createListingRow(
  listing,
  { showActions = false, myBid = null } = {},
) {
  const image = listing.media?.[0];
  const url = `${BASE}listing/?id=${listing.id}`;
  const title = escapeHtml(listing.title);
  const hasBids = (listing.bids ?? []).length > 0;

  // Grey box if there is no image
  const imageHtml = image
    ? `<img src="${escapeHtml(image.url)}" alt="" class="size-full object-cover">`
    : "";

  // Edit is always shown on own listings, delete only when there are no bids
  let actionsHtml = "";
  if (showActions) {
    const deleteButton = hasBids
      ? ""
      : `<button type="button" data-delete-id="${listing.id}" data-title="${title}"
          aria-label="Delete ${title}"
          class="flex size-11 items-center justify-center rounded-lg text-text-muted hover:bg-subtle hover:text-error">
          ${trashIcon}
        </button>`;

    actionsHtml = `
      <div class="flex shrink-0 items-start">
        <a href="${BASE}listing/create/?id=${listing.id}" aria-label="Edit ${title}"
          class="flex size-11 items-center justify-center rounded-lg text-text-muted hover:bg-subtle hover:text-primary">
          ${pencilIcon}
        </a>
        ${deleteButton}
      </div>`;
  }

  return /* html */ `
    <li class="flex gap-3 border-b border-divider py-3 last:border-b-0">
      <a href="${url}" tabindex="-1" aria-hidden="true"
        class="size-16 shrink-0 overflow-hidden rounded-lg bg-subtle">
        ${imageHtml}
      </a>
      <div class="min-w-0 flex-1">
        <h3 class="truncate font-heading font-semibold">
          <a href="${url}" class="hover:underline">${title}</a>
        </h3>
                <p class="mt-1 flex items-center gap-1.5 text-sm">${diamondIcon()} ${myBid !== null ? `Your bid: ${myBid}` : bidText(listing)}</p>
        <p class="mt-0.5 text-sm text-text-muted">${timeLeft(listing.endsAt)}</p>
      </div>
      ${actionsHtml}
    </li>
  `;
}
