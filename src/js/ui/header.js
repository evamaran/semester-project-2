import { load } from "../utils/storage.js";
import { logout } from "../api/auth.js";
import { getProfile } from "../api/profiles.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import {
  diamondIcon,
  searchIcon,
  menuIcon,
  plusIcon,
  caretDownIcon,
} from "./icons.js";

// Start of every link, e.g. "/semester-project-2/". Works on the dev server and GitHub Pages.
const BASE = import.meta.env.BASE_URL;

// Classes for the links in the mobile menu
const MENU_LINK =
  "block w-full rounded px-3 py-3 text-left font-semibold text-text hover:bg-subtle";

// Makes a button open and close a menu, and updates aria-expanded
function setupMenuToggle(buttonId, menuId) {
  const button = document.getElementById(buttonId);
  const menu = document.getElementById(menuId);

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("hidden") === false;
    button.setAttribute("aria-expanded", isOpen);
  });
}

// Logo: "Re:Market" on all screens, tagline on desktop only
function logoHtml() {
  return /* html */ `
    <a href="${BASE}" aria-label="Re:Market, go to front page" class="flex flex-col items-center">
      <span class="font-heading text-2xl font-black md:text-3xl">
        <span class="text-primary">Re:</span><span class="text-text">Market</span>
      </span>
      <span class="hidden text-sm font-medium text-text md:block">Bid. Buy. Reuse.</span>
    </a>
  `;
}

// Search form (desktop only)
function searchHtml() {
  return /* html */ `
    <form action="${BASE}" method="get" role="search" class="relative hidden md:block">
      <label for="headerSearch" class="sr-only">Search listings</label>
      <input type="search" id="headerSearch" name="q" placeholder="Search listings..."
        class="rounded-full border border-border bg-surface py-2 pl-4 pr-11 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary">
      <button type="submit" aria-label="Search"
        class="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-primary hover:bg-subtle">
        ${searchIcon()}
      </button>
    </form>
  `;
}

// Hamburger button (mobile only)
function hamburgerHtml() {
  return /* html */ `
    <button type="button" id="menuButton" aria-label="Open menu" aria-expanded="false"
      aria-controls="mainMenu" class="grid size-11 place-items-center text-primary md:hidden">
      ${menuIcon()}
    </button>
  `;
}

/**
 * Puts the header together. The parts that are the same for everyone
 * (logo, search, hamburger) are added here.
 * @param {string} rightSide - HTML for the right side, before the hamburger.
 * @param {string} menuLinks - HTML for the links in the mobile menu.
 * @returns {string} The header HTML.
 */
function headerLayout(rightSide, menuLinks) {
  return /* html */ `
    <div class="mx-auto flex min-h-15 max-w-5xl items-center justify-between gap-6 px-4 py-2">
      ${logoHtml()}
      ${searchHtml()}
      <div class="flex items-center gap-6">
        ${rightSide}
        ${hamburgerHtml()}
      </div>
    </div>

    <!-- Mobile menu: hidden until opened -->
    <nav id="mainMenu"
      class="absolute right-4 top-full z-10 mt-2 hidden w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg md:hidden">
      ${menuLinks}
    </nav>
  `;
}

// Header for a logged-in student
function loggedInHeader(user) {
  const rightSide = /* html */ `
    <!-- New listing (desktop only) -->
    <a href="${BASE}listing/create/" class="hidden items-center gap-1 font-semibold text-text md:flex">
      ${plusIcon()}
      New listing
    </a>

    <!-- Credits -->
    <a href="${BASE}profile/" aria-label="Your credits. Go to your profile"
      class="flex items-center gap-1 font-semibold text-text">
      ${diamondIcon("size-5 text-primary")}
      <span id="headerCredits">…</span>
    </a>

    <!-- Avatar dropdown (desktop only) -->
    <div class="relative hidden md:block">
      <button type="button" id="avatarButton" aria-label="Open account menu" aria-expanded="false"
        aria-controls="accountMenu" class="flex items-center gap-1">
        <img src="${escapeHtml(user.avatar?.url ?? "")}" alt="" class="size-8 rounded-full object-cover">
        ${caretDownIcon()}
      </button>

      <div id="accountMenu"
        class="hidden absolute right-0 top-full z-10 mt-2 w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg">
        <p class="px-3 py-2 font-semibold">${escapeHtml(user.name)}</p>
        <a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My profile</a>
        <a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My listings</a>
        <a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My bids</a>
        <button type="button" class="js-logout block w-full rounded px-3 py-2 text-left hover:bg-subtle">
          Log out
        </button>
      </div>
    </div>
  `;

  const menuLinks = /* html */ `
    <a href="${BASE}listing/create/" class="${MENU_LINK}">New listing</a>
    <a href="${BASE}profile/" class="${MENU_LINK}">My profile</a>
    <button type="button" class="js-logout ${MENU_LINK}">Log out</button>
  `;

  return headerLayout(rightSide, menuLinks);
}

// Header for a visitor (not logged in)
function visitorHeader() {
  const rightSide = /* html */ `
    <a href="${BASE}auth/" class="hidden font-semibold text-primary md:block">Log in</a>
  `;

  const menuLinks = /* html */ `
    <a href="${BASE}auth/" class="${MENU_LINK}">Log in or register</a>
  `;

  return headerLayout(rightSide, menuLinks);
}

/**
 * Shows the right header (visitor or logged in) and makes the menus,
 * Log out and credits work.
 */
export async function renderHeader() {
  const header = document.querySelector("header");
  const user = load("user");

  header.innerHTML = user ? loggedInHeader(user) : visitorHeader();
  setupMenuToggle("menuButton", "mainMenu");

  // Visitors have no account menu, Log out or credits, so stop here
  if (!user) return;

  setupMenuToggle("avatarButton", "accountMenu");

  // Log out buttons (mobile + desktop)
  document.querySelectorAll(".js-logout").forEach((button) => {
    button.addEventListener("click", () => {
      logout();
      window.location.href = BASE;
    });
  });

  // Credits from the API
  const credits = document.getElementById("headerCredits");
  try {
    const profile = await getProfile(user.name);
    credits.textContent = profile.credits;
    credits
      .closest("a")
      .setAttribute(
        "aria-label",
        `Your credits: ${profile.credits}. Go to your profile`,
      );
  } catch {
    credits.textContent = "-";
  }
}
