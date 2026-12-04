import { timeLeft, isEndingSoon, isJustListed } from "../utils/time.js";
import { escapeHtml } from "../utils/escapeHtml.js";

const BASE = import.meta.env.BASE_URL;

// Paste your diamond SVG here (the same one as on your test card)
const diamondIcon = `<svg class="size-4 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg">
					<path d="M5.22959 0C4.94144 9.40815e-05 4.65777 0.0713394 4.40377 0.20741C4.14978 0.34348 3.93331 0.540166 3.77359 0.78L0.18459 6.162C-0.0344103 6.492 -0.0604102 6.914 0.11659 7.268C2.08177 11.1954 4.81109 14.691 8.14459 17.55L9.89459 19.051C10.1175 19.2421 10.4015 19.3471 10.6951 19.3471C10.9887 19.3471 11.2727 19.2421 11.4956 19.051L13.2456 17.551C16.5796 14.6918 19.3092 11.1958 21.2746 7.268C21.4516 6.914 21.4246 6.492 21.2056 6.162L17.6146 0.78C17.4549 0.540491 17.2385 0.34409 16.9847 0.208205C16.7309 0.0723201 16.4475 0.00114881 16.1596 0.000999928L5.22959 0ZM5.02159 1.611C5.04446 1.57682 5.0754 1.5488 5.11168 1.52944C5.14797 1.51008 5.18846 1.49997 5.22959 1.5H7.56959L5.65459 6.096C5.61204 6.20162 5.57858 6.31068 5.55459 6.422C4.85033 6.36947 4.14691 6.30613 3.44459 6.232L2.03959 6.085L5.02159 1.611ZM1.97459 7.586C3.76989 10.8775 6.13838 13.822 8.96859 16.281L5.84359 7.947C4.99099 7.88838 4.13952 7.81437 3.28959 7.725L1.97459 7.586ZM7.48059 8.04L10.6946 16.614L13.9096 8.04C11.7674 8.1371 9.62182 8.1371 7.47959 8.04M15.5466 7.947L12.4216 16.281C15.2518 13.822 17.6203 10.8775 19.4156 7.586L18.1006 7.725C17.2506 7.81367 16.3993 7.88767 15.5466 7.947ZM19.3496 6.085L17.9436 6.233C17.2413 6.30713 16.5379 6.37047 15.8336 6.423C15.81 6.31138 15.7769 6.20198 15.7346 6.096L13.8196 1.5H16.1596C16.2007 1.49997 16.2412 1.51008 16.2775 1.52944C16.3138 1.5488 16.3447 1.57682 16.3676 1.611L19.3496 6.085ZM14.2866 6.52C11.8926 6.644 9.49792 6.644 7.10259 6.52L9.19459 1.5H12.1946L14.2866 6.52Z"
					fill="currentColor"/></svg>`;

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

  // Grey box if the seller didn't add an image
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
						<span class="flex items-center gap-1.5 font-semibold">${diamondIcon} ${bidText}</span>
						<span class="text-text-muted">${timeLeft(listing.endsAt)}</span>
					</div>
				</div>
			</a>
		</li>
	`;
}
