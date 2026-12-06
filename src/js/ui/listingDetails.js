import { timeLeft } from "../utils/time.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { diamondIcon } from "./icons.js";

/**
 * Builds the tag chips. Returns nothing if there are no tags.
 * @param {string[]} tags - The tags from the API.
 * @returns {string} The tags HTML.
 */
function tagsHtml(tags = []) {
  if (!tags.length) return "";
  const items = tags
    .map(
      (tag) =>
        `<li class="rounded-full border border-border bg-surface px-3 py-1 text-sm">${escapeHtml(tag)}</li>`,
    )
    .join("");
  return `<ul class="mt-4 flex flex-wrap gap-2" aria-label="Tags">${items}</ul>`;
}

/**
 * Builds the seller name with avatar.
 * @param {Object} seller - The seller from the API.
 * @returns {string} The seller HTML.
 */
function sellerHtml(seller) {
  if (!seller) return "";
  const avatar = seller.avatar?.url
    ? `<img src="${escapeHtml(seller.avatar.url)}" alt="" class="size-8 rounded-full object-cover">`
    : `<span class="size-8 rounded-full bg-subtle"></span>`;
  return /* html */ `
    <p class="mt-4 flex items-center gap-2 text-sm">
      <span class="text-text-muted">Seller:</span>
      ${avatar}
      <span class="font-semibold">${escapeHtml(seller.name)}</span>
    </p>
  `;
}

/**
 * Builds the gallery: main image + thumbnails (if more than one image).
 * @param {Object[]} media - The images from the API ({ url, alt }).
 * @param {string} title - The listing title, used as fallback alt text.
 * @returns {string} The gallery HTML.
 */
function galleryHtml(media = [], title = "") {
  // No images: grey box
  if (!media.length) {
    return `<div class="grid aspect-4/3 w-full place-items-center rounded-xl bg-subtle text-sm text-text-muted">No image</div>`;
  }

  const main = media[0];
  const mainImage = /* html */ `
    <div class="aspect-4/3 w-full overflow-hidden rounded-xl bg-subtle">
      <img id="mainImage" src="${escapeHtml(main.url)}" alt="${escapeHtml(main.alt || title)}"
        class="size-full object-cover">
    </div>
  `;

  // Only one image: no thumbnails or arrows
  if (media.length === 1) return mainImage;

  const thumbs = media
    .map(
      (image, index) => /* html */ `
      <li class="flex-1">
        <button type="button" data-index="${index}" aria-label="Show image ${index + 1}"
          ${index === 0 ? 'aria-current="true"' : ""}
          class="block aspect-4/3 w-full overflow-hidden rounded-lg bg-subtle aria-current:ring-2 aria-current:ring-primary">
          <img src="${escapeHtml(image.url)}" alt="" class="size-full object-cover">
        </button>
      </li>`,
    )
    .join("");

  return /* html */ `
    ${mainImage}
    <div class="mt-3 flex items-center gap-2">
      <button type="button" id="prevImage" aria-label="Previous image"
        class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-subtle">‹</button>
      <ul class="flex flex-1 gap-2">${thumbs}</ul>
      <button type="button" id="nextImage" aria-label="Next image"
        class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-subtle">›</button>
    </div>
  `;
}

/**
 * Builds the HTML for the single listing page.
 * @param {Object} listing - A listing from the API.
 * @returns {string} The listing HTML.
 */
export function createListingDetails(listing) {
  const bids = listing.bids ?? [];

  // Highest bid, or "No bids yet"
  const bidText = bids.length
    ? `Current bid: ${Math.max(...bids.map((bid) => bid.amount))}`
    : "No bids yet";

  return /* html */ `
    <h1 class="font-heading text-3xl font-bold">${escapeHtml(listing.title)}</h1>

			<!-- Mobile -->
			<p class="mt-2 flex items-center gap-4 text-sm md:hidden">
 				<span class="flex items-center gap-1.5 font-semibold">${diamondIcon()} ${bidText}</span>
				<span class="text-text-muted">${timeLeft(listing.endsAt)}</span>
			</p>

			<div class="mt-6 grid gap-8 md:grid-cols-2">
				<!-- Left: gallery + tags -->
				<div>
					<!-- Gallery: main image + thumbnails -->
					${galleryHtml(listing.media, listing.title)}
					${tagsHtml(listing.tags)}
				</div>

				<!-- Right: description, seller, bidding, bid history -->
				<div>
					<p class="whitespace-pre-line">${escapeHtml(listing.description || "No description.")}</p>
					${sellerHtml(listing.seller)}
					<section class="mt-8" aria-labelledby="biddingHeading">
						<h2 id="biddingHeading" class="font-heading text-2xl font-bold">Bidding</h2>

						<dl class="mt-3 space-y-1 text-sm">
							<div class="flex items-center gap-2">
								<dt class="sr-only">Current bid</dt>
								<dd class="flex items-center gap-1.5 font-semibold">◆ No bids yet</dd>
							</div>
							<div>
								<dt class="sr-only">Number of bids</dt>
								<dd class="text-text-muted">0 bids</dd>
							</div>
							<div>
								<dt class="sr-only">Time left</dt>
								<dd class="text-text-muted">3 days left</dd>
							</div>
						</dl>

						<!-- Bid form (logged in users only) -->
						<form id="bidForm" class="mt-4" novalidate>
							<label for="bidAmount" class="block text-sm font-semibold">Your bid</label>
							<div class="relative mt-1 max-w-48">
								<span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
									aria-hidden="true">◆</span>
								<input id="bidAmount" name="amount" type="number" min="1" step="1" inputmode="numeric"
									aria-describedby="bidHint"
									class="min-h-11 w-full rounded-lg border border-border bg-surface pl-9 pr-3" />
							</div>
							<p id="bidHint" class="mt-1 text-sm text-text-muted">Enter number of credits to bid</p>
							<button type="submit"
								class="mt-4 min-h-11 rounded-lg bg-primary px-6 font-semibold text-on-primary hover:opacity-90">
								Place bid
							</button>
						</form>
					</section>
					<section class="mt-8" aria-labelledby="bidHistoryHeading">
						<h2 id="bidHistoryHeading" class="font-heading text-2xl font-bold">Bid history</h2>

						<ol class="mt-3 max-w-sm space-y-3 text-sm">
							<li class="flex items-center gap-3">
								<span class="size-8 shrink-0 rounded-full bg-subtle"></span>
								<span class="flex-1 font-semibold">Chris99</span>
								<span class="flex items-center gap-1.5">◆ 450</span>
								<span class="w-24 text-right text-text-muted">2 hours ago</span>
							</li>
							<li class="flex items-center gap-3">
								<span class="size-8 shrink-0 rounded-full bg-subtle"></span>
								<span class="flex-1 font-semibold">GTAMaster</span>
								<span class="flex items-center gap-1.5">◆ 400</span>
								<span class="w-24 text-right text-text-muted">4 hours ago</span>
							</li>
						</ol>

						<!-- Shown instead of the list when there are no bids -->
						<p class="mt-3 text-sm text-text-muted">No bids yet. Be the first!</p>
					</section>
				</div>
			</div>
  `;
}
