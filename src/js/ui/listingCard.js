import { timeLeft, isEndingSoon, isJustListed } from "../utils/time.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { diamondIcon } from "./icons.js";

const BASE = import.meta.env.BASE_URL;

/**
 * Picks the status badge for a listing, if any.
 * @param {Object} listing - A listing from the API.
 * @returns {string} The badge HTML, or an empty string.
 */
function statusBadge(listing) {
  const badgeClasses =
    "absolute right-2 top-2 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold shadow-sm";

  // Search results can include ended auctions
  if (new Date(listing.endsAt) <= new Date()) {
    return `<span class="${badgeClasses} text-text-muted">Ended</span>`;
  }

  if (isEndingSoon(listing.endsAt)) {
    return `<span class="${badgeClasses} text-error">Ending soon</span>`;
  }
  if (isJustListed(listing.created)) {
    return `<span class="${badgeClasses} text-primary">Just listed</span>`;
  }
  return "";
}

/**
 * Builds the HTML for one listing card in the feed.
 * @param {Object} listing - A listing from the API.
 * @returns {string} The card HTML (an <li>).
 */
export function createListingCard(listing) {
  const image = listing.media?.[0];
  const bids = listing.bids ?? [];

  // Highest bid, or "No bids yet"
  const bidText = bids.length
    ? `<span class="sr-only">Current bid:</span> ${Math.max(...bids.map((bid) => bid.amount))}`
    : "No bids yet";

  // Gray box if the seller didn't add an image
  const imageHtml = image
    ? `<img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt || listing.title)}" class="aspect-4/3 w-full object-cover">`
    : `<div class="grid aspect-4/3 w-full place-items-center bg-subtle text-sm text-text-muted">No image</div>`;

  return /* html */ `
		<li>
			<a href="${BASE}listing/?id=${listing.id}"
				class="block h-full overflow-hidden rounded-xl border border-divider bg-surface hover:shadow-md">
				<div class="relative">
					${imageHtml}
					${statusBadge(listing)}
				</div>
				<div class="p-4">
					<h2 class="font-heading text-xl font-semibold">${escapeHtml(listing.title)}</h2>
					<p class="mt-1 line-clamp-2 text-sm text-text-muted">${escapeHtml(listing.description)}</p>
					<div class="mt-3 flex items-center justify-between text-sm">
						<span class="flex items-center gap-1.5 font-semibold">${diamondIcon()} ${bidText}</span>
						<span class="text-text-muted">${timeLeft(listing.endsAt)}</span>
					</div>
				</div>
			</a>
		</li>
	`;
}
