import { renderHeader } from "../ui/header.js";
import { getListings, searchListings } from "../api/listings.js";
import { createListingCard } from "../ui/listingCard.js";

renderHeader();

const grid = document.getElementById("listingsGrid");
const heading = document.getElementById("feedHeading");
const loadMoreButton = document.getElementById("loadMoreButton");
let currentPage = 1;

// Read the search text from the address, e.g. ?q=chair
// If there is no ?q=, query is just an empty string.
const query =
  new URLSearchParams(window.location.search).get("q")?.trim() ?? "";

// If someone searched, change the heading and tab title, and put the search text back into the search fields.
if (query) {
  heading.textContent = `Results for "${query}"`;
  document.title = `Search: ${query} | Re:Market`;
}
document.querySelectorAll('input[name="q"]').forEach((input) => {
  input.value = query;
});

/**
 * Loads one page of listings and adds the cards to the feed.
 * @param {number} page - The page number to load.
 */
async function loadListings(page) {
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = "Loading...";

  try {
    // Ssearch if there is a query, otherwise get the normal feed
    const { data, meta } = query
      ? await searchListings(query, page)
      : await getListings(page);

    // Nothing found on the first page
    if (page === 1 && data.length === 0) {
      grid.innerHTML = `<li class="text-text-muted">No listings found. <a href="./" class="font-semibold text-primary underline">Show all listings</a></li>`;
      loadMoreButton.classList.add("hidden");
      return;
    }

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
