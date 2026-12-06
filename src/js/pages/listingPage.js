import { renderHeader } from "../ui/header.js";
import { getListing } from "../api/listings.js";
import { createListingDetails } from "../ui/listingDetails.js";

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

async function init() {
  if (!id) {
    // show "Listing not found"
    return;
  }
  const { data: listing } = await getListing(id);
  const container = document.getElementById("listingContainer");
  container.innerHTML = createListingDetails(listing);
  setupGallery(listing.media, listing.title);
}

init();
