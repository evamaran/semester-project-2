import { renderHeader } from "../ui/header.js";
import { getListings, searchListings } from "../api/listings.js";
import { createListingCard } from "../ui/listingCard.js";

renderHeader();

const grid = document.getElementById("listingsGrid");
const heading = document.getElementById("feedHeading");
const loadMoreButton = document.getElementById("loadMoreButton");
const sortSelect = document.getElementById("sortSelect");
const chips = document.querySelectorAll("#categoryChips a");
let currentPage = 1;

// Read search, category and sort from the address,
// e.g. ?q=chair or ?category=books&sort=ending
const params = new URLSearchParams(window.location.search);
const query = params.get("q")?.trim() ?? "";
const category = params.get("category") ?? "";
const sort = params.get("sort") === "ending" ? "ending" : "newest"; // Only allow the two values

// Remember the search/filter/sort, so "Back to listings" can return to it
sessionStorage.setItem("feedSearch", window.location.search);

// If someone searched, change the heading and tab title
if (query) {
  heading.textContent = `Results for "${query}"`;
  document.title = `Search: ${query} | Re:Market`;
}

// Put the search text back into the search fields
document.querySelectorAll('input[name="q"]').forEach((input) => {
  input.value = query;
});

// Mark the active chip, and let the chip links keep the chosen sort
chips.forEach((chip) => {
  const chipCategory = chip.dataset.category;

  if (chipCategory === category && !query) {
    chip.setAttribute("aria-current", "true");
  } else {
    chip.removeAttribute("aria-current");
  }

  const chipParams = new URLSearchParams();
  if (chipCategory) chipParams.set("category", chipCategory);
  if (sort !== "newest") chipParams.set("sort", sort);
  chip.href = chipParams.toString() ? `?${chipParams}` : "./";
});

// Show the chosen sort in the dropdown
sortSelect.value = sort;

// Hide sort when searching (search results can include ended auctions,
// so "Ending soon" wouldn't make sense there)
if (query) {
  sortSelect.parentElement.hidden = true;
}

// When the sort changes, reload the page with the new sort (and keep the category)
sortSelect.addEventListener("change", () => {
  const newParams = new URLSearchParams();
  if (category) newParams.set("category", category);
  newParams.set("sort", sortSelect.value);
  window.location.search = newParams.toString();
});

/**
 * Loads one page of listings (or search results) and adds the cards to the feed.
 * @param {number} page - The page number to load.
 */
async function loadListings(page) {
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = "Loading...";

  try {
    // Search if there is a query, otherwise get the feed with category and sort
    const { data, meta } = query
      ? await searchListings(query, page)
      : await getListings({ page, category, sort }); // Category and sort added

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
