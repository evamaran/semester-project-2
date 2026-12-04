import { renderHeader } from "../ui/header.js";
import { getListings } from "../api/listings.js";
import { createListingCard } from "../ui/listingCard.js";

renderHeader();

const grid = document.getElementById("listingsGrid");

const loadMoreButton = document.getElementById("loadMoreButton");
let currentPage = 1;

/**
 * Loads one page of listings and adds the cards to the feed.
 * @param {number} page - The page number to load.
 */
async function loadListings(page) {
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = "Loading...";

  try {
    const { data, meta } = await getListings(page);
    grid.insertAdjacentHTML("beforeend", data.map(createListingCard).join(""));

    // Hide the button when there are no more pages
    loadMoreButton.classList.toggle("hidden", meta.isLastPage);
  } catch (error) {
    grid.insertAdjacentHTML(
      "beforeend",
      `<li class="text-error">Could not load listings. ${error.message}</li>`,
    );
  } finally {
    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Load more";
  }
}

loadMoreButton.addEventListener("click", () => {
  currentPage++;
  loadListings(currentPage);
});

loadListings(currentPage);
