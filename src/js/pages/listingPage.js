import { renderHeader } from "../ui/header.js";
import { getListing } from "../api/listings.js";
import { createListingDetails } from "../ui/listingDetails.js";
import { showMessage } from "../ui/messages.js";
import { placeBid } from "../api/bids.js";

renderHeader();

// "Back to listings" goes back to the feed with the same search/filter/sort
const backLink = document.getElementById("backLink");
const feedSearch = sessionStorage.getItem("feedSearch") ?? "";
backLink.href = `${import.meta.env.BASE_URL}${feedSearch}`;

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

/**
 * Makes the gallery work: click a thumbnail or the arrows to change the main image.
 * @param {Object[]} media - The images from the API ({ url, alt }).
 * @param {string} title - The listing title, used as fallback alt text.
 */
function setupGallery(media = [], title = "") {
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll("button[data-index]");

  // No thumbnails = 0 or 1 image, nothing to click
  if (!mainImage || !thumbs.length) return;

  let current = 0; // the image showing now

  /**
   * Shows the image with the given index and marks its thumbnail.
   * @param {number} index - Which image to show.
   */
  function showImage(index) {
    // Wrap around: after the last image comes the first, and the other way
    current = (index + media.length) % media.length;

    const image = media[current];
    mainImage.src = image.url;
    mainImage.alt = image.alt || title;

    // Move aria-current (and the ring) to the right thumbnail
    thumbs.forEach((thumb, i) => {
      if (i === current) {
        thumb.setAttribute("aria-current", "true");
      } else {
        thumb.removeAttribute("aria-current");
      }
    });
  }

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () =>
      showImage(Number(thumb.dataset.index)),
    );
  });

  document
    .getElementById("prevImage")
    .addEventListener("click", () => showImage(current - 1));
  document
    .getElementById("nextImage")
    .addEventListener("click", () => showImage(current + 1));
}

/**
 * Makes the bid form work: checks the amount, sends the bid and reloads the listing.
 * @param {string} listingId - The listing ID.
 * @param {number} minBid - The lowest allowed bid.
 */
function setupBidForm(listingId, minBid) {
  const form = document.getElementById("bidForm");
  if (!form) return; // no form = ended, logged out or own listing

  const input = document.getElementById("bidAmount");
  const message = document.getElementById("bidMessage");
  const button = form.querySelector("button[type='submit']");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const amount = Number(input.value);

    // Check the amount before sending
    if (!Number.isInteger(amount) || amount < minBid) {
      showMessage(
        message,
        `Your bid must be a whole number of at least ${minBid} credits.`,
      );
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    input.removeAttribute("aria-invalid");
    button.disabled = true; // stops double clicks while sending

    try {
      await placeBid(listingId, amount);
      // Reload the page so the new bid, bid history and credits all update
      window.location.reload();
    } catch (error) {
      showMessage(message, `Could not place bid. ${error.message}`);
      button.disabled = false;
    }
  });
}

/**
 * Loads the listing from the URL id and shows it on the page.
 */
async function init() {
  const container = document.getElementById("listingContainer");
  const message = document.getElementById("listingMessage");

  // No id in the URL
  if (!id) {
    showMessage(
      message,
      "Listing not found. Go back to the listings and pick one.",
    );
    return;
  }

  try {
    const { data: listing } = await getListing(id);
    container.innerHTML = createListingDetails(listing);
    document.title = `${listing.title} | Re:Market`;
    setupGallery(listing.media, listing.title);

    // The bid must be higher than current bid
    const bids = listing.bids ?? [];
    const currentBid = bids.length
      ? Math.max(...bids.map((bid) => bid.amount))
      : 0;
    setupBidForm(listing.id, currentBid + 1);
  } catch (error) {
    // Wrong id, network problem or API error
    showMessage(message, `Could not load this listing. ${error.message}`);
  }
}

init();
