import { load } from "../utils/storage.js";
import { logout } from "../api/auth.js";
import { getProfile } from "../api/profiles.js";

// Start of every link, e.g. "/semester-project-2/". Works on the dev server and GitHub Pages.
const BASE = import.meta.env.BASE_URL;

/**
 * Makes a button open and close a menu.
 * @param {string} buttonId - The id of the button that opens the menu.
 * @param {string} menuId - The id of the menu to show or hide.
 */
function setupMenuToggle(buttonId, menuId) {
  const button = document.getElementById(buttonId);
  const menu = document.getElementById(menuId);

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("hidden") === false;
    button.setAttribute("aria-expanded", isOpen);
  });
}

/**
 * Builds the header HTML for a logged-in student.
 * @param {Object} user - The logged-in user from localStorage.
 * @returns {string} The header HTML.
 */
function loggedInHeader(user) {
  return /* html */ `
		<div class="mx-auto flex min-h-15 max-w-5xl items-center justify-between gap-6 px-4 py-2">

			<!-- Logo: "Re:" on mobile, "Re:Market" + tagline on desktop -->
			<a href="${BASE}" aria-label="Re:Market, go to front page" class="flex flex-col items-center">
				<span class="font-heading text-2xl font-black md:text-3xl">
					<span class="text-primary">Re:</span><span class="hidden text-text md:inline">Market</span>
				</span>
				<span class="hidden text-sm font-medium text-text md:block">Bid. Buy. Reuse.</span>
			</a>

			<!-- Search (desktop only) -->
			<form action="${BASE}" method="get" role="search" class="relative hidden md:block">
				<label for="headerSearch" class="sr-only">Search listings</label>
				<input type="search" id="headerSearch" name="q" placeholder="Search listings..."
					class="rounded-full border border-border bg-surface py-2 pl-4 pr-10 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary">
				<button type="submit" aria-label="Search"
					class="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
					<svg class="size-5" viewBox="0 0 18 18" fill="none" aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M10.9635 12.0235C9.61561 13.1004 7.90657 13.6203 6.18734 13.4765C4.46812 13.3327 2.86921 12.5361 1.71901 11.2502C0.568806 9.9643 -0.045372 8.28682 0.00261415 6.56226C0.0506003 4.83769 0.757107 3.19696 1.97703 1.97703C3.19696 0.757107 4.83769 0.0506003 6.56226 0.00261415C8.28682 -0.045372 9.9643 0.568806 11.2502 1.71901C12.5361 2.86921 13.3327 4.46812 13.4765 6.18735C13.6203 7.90657 13.1004 9.61561 12.0235 10.9635L17.1795 16.1185C17.2531 16.1871 17.3122 16.2699 17.3532 16.3619C17.3942 16.4539 17.4163 16.5532 17.418 16.6539C17.4198 16.7546 17.4013 16.8547 17.3636 16.9481C17.3259 17.0414 17.2697 17.1263 17.1985 17.1975C17.1273 17.2687 17.0424 17.3249 16.9491 17.3626C16.8557 17.4003 16.7556 17.4188 16.6549 17.417C16.5542 17.4153 16.4549 17.3932 16.3629 17.3522C16.2709 17.3112 16.1881 17.2521 16.1195 17.1785L10.9635 12.0235ZM3.03746 10.4615C2.3035 9.72742 1.80361 8.79228 1.60097 7.77423C1.39833 6.75617 1.50203 5.70089 1.89897 4.74176C2.29591 3.78262 2.96827 2.96268 3.83107 2.38556C4.69388 1.80844 5.7084 1.50004 6.74643 1.49934C7.78445 1.49864 8.79939 1.80567 9.66297 2.38163C10.5266 2.95759 11.2 3.77663 11.5982 4.73523C11.9965 5.69383 12.1016 6.74897 11.9003 7.7673C11.6991 8.78563 11.2004 9.72143 10.4675 10.4565L10.4625 10.4615L10.4575 10.4655C9.47255 11.4481 8.13788 11.9996 6.74663 11.9988C5.35537 11.9981 4.0213 11.4451 3.03746 10.4615Z"
							fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
			</form>

			<!-- Right side -->
			<div class="flex items-center gap-6">

				<!-- New listing (desktop only) -->
				<a href="${BASE}listing/create/" class="hidden items-center gap-1 font-semibold text-text md:flex">
					<svg class="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
						<path d="M5.75 10.75V0.75M0.75 5.75H10.75" stroke-width="1.5" stroke-linecap="round"
							stroke="currentColor" />
					</svg>

					New listing
				</a>

				<!-- Credits -->
				<a href="${BASE}profile/" aria-label="Your credits. Go to your profile"
					class="flex items-center gap-1 font-semibold text-text">
					<svg class="size-5 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M5.22959 0C4.94144 9.40815e-05 4.65777 0.0713394 4.40377 0.20741C4.14978 0.34348 3.93331 0.540166 3.77359 0.78L0.18459 6.162C-0.0344103 6.492 -0.0604102 6.914 0.11659 7.268C2.08177 11.1954 4.81109 14.691 8.14459 17.55L9.89459 19.051C10.1175 19.2421 10.4015 19.3471 10.6951 19.3471C10.9887 19.3471 11.2727 19.2421 11.4956 19.051L13.2456 17.551C16.5796 14.6918 19.3092 11.1958 21.2746 7.268C21.4516 6.914 21.4246 6.492 21.2056 6.162L17.6146 0.78C17.4549 0.540491 17.2385 0.34409 16.9847 0.208205C16.7309 0.0723201 16.4475 0.00114881 16.1596 0.000999928L5.22959 0ZM5.02159 1.611C5.04446 1.57682 5.0754 1.5488 5.11168 1.52944C5.14797 1.51008 5.18846 1.49997 5.22959 1.5H7.56959L5.65459 6.096C5.61204 6.20162 5.57858 6.31068 5.55459 6.422C4.85033 6.36947 4.14691 6.30613 3.44459 6.232L2.03959 6.085L5.02159 1.611ZM1.97459 7.586C3.76989 10.8775 6.13838 13.822 8.96859 16.281L5.84359 7.947C4.99099 7.88838 4.13952 7.81437 3.28959 7.725L1.97459 7.586ZM7.48059 8.04L10.6946 16.614L13.9096 8.04C11.7674 8.1371 9.62182 8.1371 7.47959 8.04M15.5466 7.947L12.4216 16.281C15.2518 13.822 17.6203 10.8775 19.4156 7.586L18.1006 7.725C17.2506 7.81367 16.3993 7.88767 15.5466 7.947ZM19.3496 6.085L17.9436 6.233C17.2413 6.30713 16.5379 6.37047 15.8336 6.423C15.81 6.31138 15.7769 6.20198 15.7346 6.096L13.8196 1.5H16.1596C16.2007 1.49997 16.2412 1.51008 16.2775 1.52944C16.3138 1.5488 16.3447 1.57682 16.3676 1.611L19.3496 6.085ZM14.2866 6.52C11.8926 6.644 9.49792 6.644 7.10259 6.52L9.19459 1.5H12.1946L14.2866 6.52Z"
							fill="currentColor" />
					</svg>
					<span id="headerCredits">…</span>
				</a>

				<!-- Avatar dropdown button (desktop only) -->
				<div class="relative hidden md:block">
					<button type="button" id="avatarButton" aria-label="Open account menu" aria-expanded="false"
						aria-controls="accountMenu" class="flex items-center gap-1">
						<img src="${user.avatar?.url}" alt="" class="size-8 rounded-full object-cover">
						<svg class="w-3 h-2 text-text-muted" viewBox="0 0 11 7" fill="none" aria-hidden="true"
							xmlns="http://www.w3.org/2000/svg">
							<path
								d="M10.6315 0H0.368974C0.0611615 0 -0.110714 0.325 0.0799115 0.546875L5.21116 6.49687C5.35804 6.66719 5.64085 6.66719 5.78929 6.49687L10.9205 0.546875C11.1112 0.325 10.9393 0 10.6315 0Z"
								fill="currentColor" />
						</svg>
					</button>

					<div id="accountMenu"
						class="hidden absolute right-0 top-full z-10 mt-2 w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg">
						<p class="px-3 py-2 font-semibold">${user.name}</p>
						<a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My profile</a>
						<a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My listings</a>
						<a href="${BASE}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My bids</a>
						<button type="button"
							class="js-logout block w-full rounded px-3 py-2 text-left hover:bg-subtle">
							Log out
						</button>
					</div>
				</div>

				<!-- Hamburger (mobile only) -->
				<button type="button" id="menuButton" aria-label="Open menu" aria-expanded="false"
					aria-controls="mainMenu" class="grid size-11 place-items-center text-primary md:hidden">
					<svg class="size-6" viewBox="0 0 16 12" fill="none" aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M15.5 5.75C15.5 5.55109 15.421 5.36032 15.2803 5.21967C15.1397 5.07902 14.9489 5 14.75 5H0.75C0.551088 5 0.360322 5.07902 0.21967 5.21967C0.0790175 5.36032 0 5.55109 0 5.75C0 5.94891 0.0790175 6.13968 0.21967 6.28033C0.360322 6.42098 0.551088 6.5 0.75 6.5H14.75C14.9489 6.5 15.1397 6.42098 15.2803 6.28033C15.421 6.13968 15.5 5.94891 15.5 5.75ZM15.5 0.75C15.5 0.551088 15.421 0.360322 15.2803 0.21967C15.1397 0.0790175 14.9489 0 14.75 0H0.75C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75C0 0.948912 0.0790175 1.13968 0.21967 1.28033C0.360322 1.42098 0.551088 1.5 0.75 1.5H14.75C14.9489 1.5 15.1397 1.42098 15.2803 1.28033C15.421 1.13968 15.5 0.948912 15.5 0.75ZM15.5 10.75C15.5 10.5511 15.421 10.3603 15.2803 10.2197C15.1397 10.079 14.9489 10 14.75 10H0.75C0.551088 10 0.360322 10.079 0.21967 10.2197C0.0790175 10.3603 0 10.5511 0 10.75C0 10.9489 0.0790175 11.1397 0.21967 11.2803C0.360322 11.421 0.551088 11.5 0.75 11.5H14.75C14.9489 11.5 15.1397 11.421 15.2803 11.2803C15.421 11.1397 15.5 10.9489 15.5 10.75Z"
							fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
			</div>
		</div>

		<!-- Mobile menu: hidden until opened -->
		<nav id="mainMenu"
			class="absolute right-4 top-full z-10 mt-2 hidden w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg md:hidden">
			<a href="${BASE}listing/create/" class="block rounded px-3 py-3 font-semibold text-text hover:bg-subtle">
				New listing
			</a>
			<a href="${BASE}profile/" class="block rounded px-3 py-3 font-semibold text-text hover:bg-subtle">
				My profile
			</a>
			<button type="button"
				class="js-logout block w-full rounded px-3 py-3 text-left font-semibold text-text hover:bg-subtle">
				Log out
			</button>
		</nav>
	`;
}

/**
 * Builds the header HTML for a visitor (not logged in).
 * @returns {string} The header HTML.
 */
function visitorHeader() {
  return /* html */ `
		<div class="mx-auto flex min-h-15 max-w-5xl items-center justify-between gap-6 px-4 py-2">

			<!-- Logo: "Re:" on mobile, "Re:Market" + tagline on desktop -->
			<a href="${BASE}" aria-label="Re:Market, go to front page" class="flex flex-col items-center">
				<span class="font-heading text-2xl font-black md:text-3xl">
					<span class="text-primary">Re:</span><span class="hidden text-text md:inline">Market</span>
				</span>
				<span class="hidden text-sm font-medium text-text md:block">Bid. Buy. Reuse.</span>
			</a>

			<!-- Search (desktop only) -->
			<form action="${BASE}" method="get" role="search" class="relative hidden md:block">
				<label for="headerSearch" class="sr-only">Search listings</label>
				<input type="search" id="headerSearch" name="q" placeholder="Search listings..."
					class="rounded-full border border-border bg-surface py-2 pl-4 pr-10 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary">
				<button type="submit" aria-label="Search"
					class="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
					<svg class="size-5" viewBox="0 0 18 18" fill="none" aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M10.9635 12.0235C9.61561 13.1004 7.90657 13.6203 6.18734 13.4765C4.46812 13.3327 2.86921 12.5361 1.71901 11.2502C0.568806 9.9643 -0.045372 8.28682 0.00261415 6.56226C0.0506003 4.83769 0.757107 3.19696 1.97703 1.97703C3.19696 0.757107 4.83769 0.0506003 6.56226 0.00261415C8.28682 -0.045372 9.9643 0.568806 11.2502 1.71901C12.5361 2.86921 13.3327 4.46812 13.4765 6.18735C13.6203 7.90657 13.1004 9.61561 12.0235 10.9635L17.1795 16.1185C17.2531 16.1871 17.3122 16.2699 17.3532 16.3619C17.3942 16.4539 17.4163 16.5532 17.418 16.6539C17.4198 16.7546 17.4013 16.8547 17.3636 16.9481C17.3259 17.0414 17.2697 17.1263 17.1985 17.1975C17.1273 17.2687 17.0424 17.3249 16.9491 17.3626C16.8557 17.4003 16.7556 17.4188 16.6549 17.417C16.5542 17.4153 16.4549 17.3932 16.3629 17.3522C16.2709 17.3112 16.1881 17.2521 16.1195 17.1785L10.9635 12.0235ZM3.03746 10.4615C2.3035 9.72742 1.80361 8.79228 1.60097 7.77423C1.39833 6.75617 1.50203 5.70089 1.89897 4.74176C2.29591 3.78262 2.96827 2.96268 3.83107 2.38556C4.69388 1.80844 5.7084 1.50004 6.74643 1.49934C7.78445 1.49864 8.79939 1.80567 9.66297 2.38163C10.5266 2.95759 11.2 3.77663 11.5982 4.73523C11.9965 5.69383 12.1016 6.74897 11.9003 7.7673C11.6991 8.78563 11.2004 9.72143 10.4675 10.4565L10.4625 10.4615L10.4575 10.4655C9.47255 11.4481 8.13788 11.9996 6.74663 11.9988C5.35537 11.9981 4.0213 11.4451 3.03746 10.4615Z"
							fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
			</form>

			<!-- Right side -->
			<div class="flex items-center gap-6">
				<a href="${BASE}auth/" class="hidden font-semibold text-primary md:block">Log in</a>

				<!-- Hamburger (mobile only) -->
				<button type="button" id="menuButton" aria-label="Open menu" aria-expanded="false"
					aria-controls="mainMenu" class="grid size-11 place-items-center text-primary md:hidden">
					<svg class="size-6" viewBox="0 0 16 12" fill="none" aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M15.5 5.75C15.5 5.55109 15.421 5.36032 15.2803 5.21967C15.1397 5.07902 14.9489 5 14.75 5H0.75C0.551088 5 0.360322 5.07902 0.21967 5.21967C0.0790175 5.36032 0 5.55109 0 5.75C0 5.94891 0.0790175 6.13968 0.21967 6.28033C0.360322 6.42098 0.551088 6.5 0.75 6.5H14.75C14.9489 6.5 15.1397 6.42098 15.2803 6.28033C15.421 6.13968 15.5 5.94891 15.5 5.75ZM15.5 0.75C15.5 0.551088 15.421 0.360322 15.2803 0.21967C15.1397 0.0790175 14.9489 0 14.75 0H0.75C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75C0 0.948912 0.0790175 1.13968 0.21967 1.28033C0.360322 1.42098 0.551088 1.5 0.75 1.5H14.75C14.9489 1.5 15.1397 1.42098 15.2803 1.28033C15.421 1.13968 15.5 0.948912 15.5 0.75ZM15.5 10.75C15.5 10.5511 15.421 10.3603 15.2803 10.2197C15.1397 10.079 14.9489 10 14.75 10H0.75C0.551088 10 0.360322 10.079 0.21967 10.2197C0.0790175 10.3603 0 10.5511 0 10.75C0 10.9489 0.0790175 11.1397 0.21967 11.2803C0.360322 11.421 0.551088 11.5 0.75 11.5H14.75C14.9489 11.5 15.1397 11.421 15.2803 11.2803C15.421 11.1397 15.5 10.9489 15.5 10.75Z"
							fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
					</svg>
				</button>
			</div>
		</div>

		<!-- Mobile menu: hidden until opened -->
		<nav id="mainMenu"
			class="absolute right-4 top-full z-10 mt-2 hidden w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg md:hidden">
			<a href="${BASE}auth/" class="block rounded px-3 py-3 font-semibold text-text hover:bg-subtle">
				Log in or register
			</a>

		</nav>
	`;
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
