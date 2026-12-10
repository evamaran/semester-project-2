// Profile page: shows the logged-in student's profile, listings and bids.

import { renderHeader } from "../ui/header.js";
import { requireLogin } from "../utils/authGuard.js";
import { showMessage } from "../ui/messages.js";
import { load, save } from "../utils/storage.js";
import {
  getProfile,
  getProfileListings,
  updateProfile,
  getProfileBids,
} from "../api/profiles.js";
import { deleteListing } from "../api/listings.js";
import { createListingRow } from "../ui/listingRow.js";
import { confirmModal } from "../ui/modal.js";
import { diamondIcon } from "../ui/icons.js";
import { escapeHtml } from "../utils/escapeHtml.js";

const listingsTab = document.getElementById("listingsTab");
const bidsTab = document.getElementById("bidsTab");
const listingsPanel = document.getElementById("listingsPanel");
const bidsPanel = document.getElementById("bidsPanel");

// Marks a tab as active or inactive (color, underline and aria-pressed)
function setTabStyle(button, isActive) {
  button.setAttribute("aria-pressed", String(isActive));
  button.classList.toggle("text-primary", isActive);
  button.classList.toggle("border-primary", isActive);
  button.classList.toggle("text-text-muted", !isActive);
  button.classList.toggle("border-transparent", !isActive);
}

// Switches between the My listings and My bids tabs
function showTab(tab) {
  const isListings = tab === "listings";
  listingsPanel.classList.toggle("hidden", !isListings);
  bidsPanel.classList.toggle("hidden", isListings);
  setTabStyle(listingsTab, isListings);
  setTabStyle(bidsTab, !isListings);
}

listingsTab.addEventListener("click", () => showTab("listings"));
bidsTab.addEventListener("click", () => showTab("bids"));

// Shows the banner, avatar, name, bio and credits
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
  document.getElementById("profileCredits").innerHTML = `
    <p class="text-sm font-semibold text-text-muted">Credits</p>
    <p class="flex items-center justify-center gap-2 md:justify-end">
      ${diamondIcon("size-6 text-primary")}
      <span class="font-heading text-2xl font-bold">${profile.credits}</span>
    </p>
  `;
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
      class="mb-4 flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 font-semibold text-on-primary hover:opacity-90 transition">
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

const editDialog = document.getElementById("editProfileDialog");
const editForm = document.getElementById("editProfileForm");
const editMessage = document.getElementById("editProfileMessage");
const saveProfileBtn = document.getElementById("saveProfileBtn");

// The profile shown on the page, so the modal can fill in the current values
let currentProfile = null;

// Fills in the modal with the current values and opens it
function openEditProfile() {
  if (!currentProfile) return; // profile not loaded yet

  document.getElementById("avatarUrl").value = currentProfile.avatar?.url ?? "";
  document.getElementById("bannerUrl").value = currentProfile.banner?.url ?? "";
  document.getElementById("bio").value = currentProfile.bio ?? "";
  editMessage.classList.add("hidden");

  editDialog.showModal();
}

document
  .getElementById("editProfileBtn")
  .addEventListener("click", openEditProfile);
document
  .getElementById("cancelEditBtn")
  .addEventListener("click", () => editDialog.close());

// Changes the avatar in the header too, so it matches the new one
function updateHeaderAvatar(oldUrl, newUrl) {
  document.querySelectorAll("header img").forEach((img) => {
    if (img.src === oldUrl) img.src = newUrl;
  });
}

editForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = currentProfile.name;

  // Only send image URLs that are filled in. Empty = keep the old image.
  const changes = { bio: document.getElementById("bio").value.trim() };
  const avatarUrl = document.getElementById("avatarUrl").value.trim();
  const bannerUrl = document.getElementById("bannerUrl").value.trim();

  if (avatarUrl) {
    changes.avatar = { url: avatarUrl, alt: `${name}'s avatar` };
  }
  if (bannerUrl) {
    changes.banner = { url: bannerUrl, alt: `${name}'s banner` };
  }

  saveProfileBtn.disabled = true;

  try {
    const updated = await updateProfile(name, changes);

    // Update the header and the saved user, so other pages show the new avatar
    updateHeaderAvatar(currentProfile.avatar?.url, updated.avatar?.url);
    save("user", {
      ...load("user"),
      avatar: updated.avatar,
      banner: updated.banner,
      bio: updated.bio,
    });

    // Show the changes on the page without a reload
    currentProfile = updated;
    showProfile(updated);
    editDialog.close();
  } catch (error) {
    showMessage(editMessage, `Could not save changes. ${error.message}`);
  } finally {
    saveProfileBtn.disabled = false; // runs both after success and error
  }
});

/**
 * Groups bids by listing, so each listing shows only once
 * with my highest bid on it.
 * @param {Object[]} bids - My bids from the API, with listing included.
 * @returns {{listing: Object, myBid: number}[]} One entry per listing.
 */
function groupBidsByListing(bids) {
  const byListing = new Map(); // listing id -> { listing, myBid }

  bids.forEach((bid) => {
    if (!bid.listing) return; // the listing may have been deleted

    const saved = byListing.get(bid.listing.id);
    if (!saved || bid.amount > saved.myBid) {
      byListing.set(bid.listing.id, {
        listing: bid.listing,
        myBid: bid.amount,
      });
    }
  });

  return [...byListing.values()];
}

/**
 * Loads my bids and shows them in the My bids tab.
 * @param {string} name - My profile name.
 */
async function loadMyBids(name) {
  try {
    const { data: bids } = await getProfileBids(name);
    const items = groupBidsByListing(bids);

    if (!items.length) {
      bidsPanel.innerHTML = `<p class="text-sm text-text-muted">You haven't bid on anything yet.</p>`;
      return;
    }

    const rows = items
      .map(({ listing, myBid }) => createListingRow(listing, { myBid }))
      .join("");
    bidsPanel.innerHTML = `<ul>${rows}</ul>`;
  } catch (error) {
    bidsPanel.innerHTML = `<p class="text-sm text-error">Could not load your bids. ${error.message}</p>`;
  }
}

/**
 * Shows someone else's profile: only their listings, no edit buttons or bids.
 * @param {string} name - The profile name.
 */
async function showOtherProfile(name) {
  // Remove things that are only for my own profile
  document.getElementById("editProfileBtn").remove();
  document.getElementById("profileCredits").remove();
  document.getElementById("profileTabs").remove();

  const heading = `<h2 class="mb-4 font-heading text-xl font-semibold">${escapeHtml(name)}'s listings</h2>`;

  try {
    const { data: listings } = await getProfileListings(name);

    if (!listings.length) {
      listingsPanel.innerHTML = `${heading}<p class="text-sm text-text-muted">No listings yet.</p>`;
      return;
    }

    const rows = listings.map((listing) => createListingRow(listing)).join("");
    listingsPanel.innerHTML = `${heading}<ul>${rows}</ul>`;
  } catch (error) {
    listingsPanel.innerHTML = `<p class="text-sm text-error">Could not load listings. ${error.message}</p>`;
  }
}

// Loads the profile from ?name= in the URL, or my own profile if there is no name
async function init() {
  const user = load("user");
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name") || user.name;
  const isOwnProfile = name === user.name;

  try {
    const profile = await getProfile(name);
    currentProfile = profile;
    showProfile(profile);

    if (isOwnProfile) {
      loadMyListings(name);
      loadMyBids(name);
    } else {
      showOtherProfile(name);
    }
  } catch (error) {
    showMessage(
      document.getElementById("profileMessage"),
      `Could not load the profile. ${error.message}`,
    );
  }
}

if (requireLogin()) {
  renderHeader();
  init();
}
