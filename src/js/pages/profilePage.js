// Profile page: shows the logged-in student's profile, listings and bids.

import { renderHeader } from "../ui/header.js";
import { requireLogin } from "../utils/authGuard.js";
import { showMessage } from "../ui/messages.js";
import { load } from "../utils/storage.js";
import { getProfile, getProfileListings } from "../api/profiles.js";
import { deleteListing } from "../api/listings.js";
import { createListingRow } from "../ui/listingRow.js";
import { confirmModal } from "../ui/modal.js";

const listingsTab = document.getElementById("listingsTab");
const bidsTab = document.getElementById("bidsTab");
const listingsPanel = document.getElementById("listingsPanel");
const bidsPanel = document.getElementById("bidsPanel");

/**
 * Styles a tab button as active or inactive.
 * @param {HTMLButtonElement} button - The tab button to style.
 * @param {boolean} isActive - True if this tab is the one being shown.
 */
function setTabStyle(button, isActive) {
  button.setAttribute("aria-selected", String(isActive));
  button.classList.toggle("text-primary", isActive);
  button.classList.toggle("border-primary", isActive);
  button.classList.toggle("text-text-muted", !isActive);
  button.classList.toggle("border-transparent", !isActive);
}

/**
 * Switches between the My listings and My bids tabs.
 * @param {"listings"|"bids"} tab - The tab to show.
 */
function showTab(tab) {
  const isListings = tab === "listings";
  listingsPanel.classList.toggle("hidden", !isListings);
  bidsPanel.classList.toggle("hidden", isListings);
  setTabStyle(listingsTab, isListings);
  setTabStyle(bidsTab, !isListings);
}

listingsTab.addEventListener("click", () => showTab("listings"));
bidsTab.addEventListener("click", () => showTab("bids"));

/**
 * Shows the banner, avatar, name and bio on the page.
 * @param {Object} profile - A profile from the API.
 */
function showProfile(profile) {
  const banner = document.getElementById("profileBanner");
  if (profile.banner?.url) {
    banner.src = profile.banner.url;
    banner.classList.remove("hidden");
  }

  const avatar = document.getElementById("profileAvatar");
  if (profile.avatar?.url) {
    avatar.src = profile.avatar.url;
  }

  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("profileBio").textContent =
    profile.bio || "No bio yet.";
  document.title = `${profile.name} | Re:Market`;
}

const BASE = import.meta.env.BASE_URL;

/**
 * Loads my listings and shows them in the My listings tab,
 * with a "Create new listing" button on top.
 * @param {string} name - My profile name.
 */
async function loadMyListings(name) {
  const createButton = `
    <a href="${BASE}listing/create/"
      class="mb-4 flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 font-heading font-semibold text-on-primary hover:opacity-90 transition">
      Create new listing
    </a>`;

  try {
    const { data: listings } = await getProfileListings(name);

    if (!listings.length) {
      listingsPanel.innerHTML = `${createButton}
        <p class="text-sm text-text-muted">You have no listings yet.</p>`;
      return;
    }

    const rows = listings
      .map((listing) => createListingRow(listing, { showActions: true }))
      .join("");
    listingsPanel.innerHTML = `${createButton}<ul>${rows}</ul>`;
  } catch (error) {
    listingsPanel.innerHTML = `<p class="text-sm text-error">Could not load your listings. ${error.message}</p>`;
  }
}

// One click listener for all delete buttons, also the ones added later
listingsPanel.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-delete-id]");
  if (!button) return;

  const confirmed = await confirmModal({
    title: "Delete this listing?",
    message: `"${button.dataset.title}" will be removed. This can't be undone.`,
  });
  if (!confirmed) return;

  button.disabled = true;
  try {
    await deleteListing(button.dataset.deleteId);
    await loadMyListings(load("user").name); // show the list without it
  } catch (error) {
    button.disabled = false;
    showMessage(
      document.getElementById("profileMessage"),
      `Could not delete listing. ${error.message}`,
    );
  }
});

/**
 * Loads the logged-in student's profile and shows it.
 */
async function init() {
  const user = load("user");

  try {
    const profile = await getProfile(user.name);
    showProfile(profile);
    loadMyListings(user.name);
  } catch (error) {
    showMessage(
      document.getElementById("profileMessage"),
      `Could not load your profile. ${error.message}`,
    );
  }
}

if (requireLogin()) {
  renderHeader();
  init();
}
