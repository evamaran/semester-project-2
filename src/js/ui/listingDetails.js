import { timeLeft, timeAgo } from "../utils/time.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { diamondIcon } from "./icons.js";
import { load } from "../utils/storage.js";

const BASE = import.meta.env.BASE_URL;

// Name as a link to the profile when logged in (profiles need login), otherwise plain text
function profileLink(name) {
  if (!load("user")) {
    return `<span class="font-semibold">${escapeHtml(name)}</span>`;
  }
  return `<a href="${BASE}profile/?name=${encodeURIComponent(name)}"
    class="font-semibold text-primary hover:underline">${escapeHtml(name)}</a>`;
}

// Tag chips, or nothing if there are no tags
function tagsHtml(tags = []) {
  if (!tags.length) return "";
  const items = tags
    .map(
      (tag) =>
        `<li class="rounded-full border border-border bg-surface px-3 py-1 text-sm capitalize">${escapeHtml(tag)}</li>`,
    )
    .join("");
  return `<ul class="mt-4 flex flex-wrap gap-2" aria-label="Tags">${items}</ul>`;
}

// Seller name with avatar
function sellerHtml(seller) {
  if (!seller) return "";
  const avatar = seller.avatar?.url
    ? `<img src="${escapeHtml(seller.avatar.url)}" alt="" class="size-8 rounded-full object-cover">`
    : `<span class="size-8 rounded-full bg-subtle"></span>`;
  return /* html */ `
    <p class="mt-4 flex items-center gap-2 text-sm">
      <span class="text-text-muted">Seller:</span>
      ${avatar}
      ${profileLink(seller.name)}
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
    <div class="aspect-4/3 w-full overflow-hidden rounded-xl bg-background">
      <img id="mainImage" src="${escapeHtml(main.url)}" alt="${escapeHtml(main.alt || title)}"
        class="size-full object-contain">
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
 * Builds the bid history list, newest bid first.
 * @param {Object[]} bids - The bids from the API.
 * @returns {string} The bid history HTML.
 */
function bidHistoryHtml(bids = []) {
  if (!bids.length) {
    return `<p class="mt-3 text-sm text-text-muted">No bids yet. Be the first!</p>`;
  }

  // Copy the array and sort it, newest first
  const sorted = [...bids].sort(
    (a, b) => new Date(b.created) - new Date(a.created),
  );

  const rows = sorted
    .map((bid) => {
      const name = bid.bidder?.name ?? "Unknown";
      const avatar = bid.bidder?.avatar?.url
        ? `<img src="${escapeHtml(bid.bidder.avatar.url)}" alt="" class="size-8 shrink-0 rounded-full object-cover">`
        : `<span class="size-8 shrink-0 rounded-full bg-subtle"></span>`;

      return /* html */ `
        <li class="flex items-center gap-3">
          ${avatar}
          <span class="flex-1">${profileLink(name)}</span>
          <span class="flex items-center gap-1.5">${diamondIcon()} ${bid.amount}</span>
          <time datetime="${bid.created}" class="w-24 text-right text-text-muted">${timeAgo(bid.created)}</time>
        </li>`;
    })
    .join("");

  return `<ol class="mt-3 max-w-sm space-y-3 text-sm">${rows}</ol>`;
}

/**
 * Builds the bid form, or a message if the user can't bid.
 * @param {Object} listing - A listing from the API.
 * @param {number|null} currentBid - The highest bid, or null if there are no bids.
 * @returns {string} The form HTML or a message.
 */
function bidFormHtml(listing, currentBid) {
  const user = load("user");
  const messageClasses = "mt-4 text-sm text-text-muted";

  // 1. Auction has ended
  if (new Date(listing.endsAt) <= new Date()) {
    return `<p class="${messageClasses}">This auction has ended.</p>`;
  }

  // 2. Not logged in
  if (!user) {
    return `<p class="${messageClasses}">
      <a href="${BASE}auth/" class="font-semibold text-primary hover:underline">Log in</a> to place a bid.
    </p>`;
  }

  // 3. Own listing: show a message and an edit button
  if (user.name === listing.seller?.name) {
    return `
      <p class="${messageClasses}">This is your listing, so you can't bid on it.</p>
      <a href="${BASE}listing/create/?id=${escapeHtml(listing.id)}"
        class="mt-4 inline-flex min-h-11 items-center rounded-lg border border-border px-6 font-semibold text-text hover:bg-subtle">
        Edit listing
      </a>
    `;
  }

  // The bid must be higher than the current bid
  const minBid = (currentBid ?? 0) + 1;

  return /* html */ `
    <form id="bidForm" class="mt-4" novalidate>
      <label for="bidAmount" class="block text-sm font-semibold">Your bid</label>
      <div class="relative mt-1 max-w-48">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">${diamondIcon()}</span>
        <input id="bidAmount" name="amount" type="number" min="${minBid}" step="1" inputmode="numeric"
          required aria-describedby="bidHint"
          class="min-h-11 w-full rounded-lg border border-border bg-surface pl-9 pr-3" />
      </div>
      <p id="bidHint" class="mt-1 text-sm text-text-muted">Minimum bid: ${minBid} credits</p>
      <p id="bidMessage" class="mt-2 hidden text-sm" role="alert"></p>
      <button type="submit"
        class="mt-4 min-h-11 rounded-lg bg-primary px-6 font-semibold text-on-primary hover:opacity-90">
        Place bid
      </button>
    </form>
  `;
}

/**
 * Builds the HTML for the single listing page.
 * @param {Object} listing - A listing from the API.
 * @returns {string} The listing HTML.
 */
export function createListingDetails(listing) {
  const bids = listing.bids ?? [];

  // Highest bid, or null if there are no bids
  const currentBid = bids.length
    ? Math.max(...bids.map((bid) => bid.amount))
    : null;

  // Text for the mobile line under the title
  const bidText =
    currentBid !== null
      ? `<span class="sr-only">Current bid:</span> ${currentBid}`
      : "No bids yet";

  // "1 bid" or "3 bids"
  const bidCount = listing._count?.bids ?? bids.length;
  const bidCountText = `${bidCount} ${bidCount === 1 ? "bid" : "bids"}`;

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
							<div>
								<dt class="sr-only">Current bid</dt>
								<dd class="flex items-center gap-1.5 font-semibold">
									${diamondIcon()} ${currentBid !== null ? currentBid : "No bids yet"}
								</dd>
							</div>
  							<div>
								<dt class="sr-only">Number of bids</dt>
								<dd class="text-text-muted">${bidCountText}</dd>
							</div>
							<div>
								<dt class="sr-only">Time left</dt>
								<dd class="text-text-muted">${timeLeft(listing.endsAt)}</dd>
							</div>
						</dl>

						${bidFormHtml(listing, currentBid)}
					</section>
					<section class="mt-8" aria-labelledby="bidHistoryHeading">
						<h2 id="bidHistoryHeading" class="font-heading text-2xl font-bold">Bid history</h2>
						${bidHistoryHtml(bids)}
					</section>
				</div>
			</div>
  `;
}
