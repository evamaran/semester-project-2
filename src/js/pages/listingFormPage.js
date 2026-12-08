// Create/edit listing page: reads the form, checks the values and sends them to the API.
// With ?id= in the address the page is in edit mode and fills in the form first.

import { renderHeader } from "../ui/header.js";
import { requireLogin } from "../utils/authGuard.js";
import {
  createListing,
  getListing,
  updateListing,
  deleteListing,
} from "../api/listings.js";
import { confirmModal } from "../ui/modal.js";
import { showMessage } from "../ui/messages.js";
import { load } from "../utils/storage.js";
import { closeIcon } from "../ui/icons.js";

if (requireLogin()) {
  renderHeader();
}

const form = document.getElementById("listingForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

const mainImageUrl = document.getElementById("mainImageUrl");
const mainPreview = document.getElementById("mainPreview");
const imageRows = document.getElementById("imageRows");
const addImageBtn = document.getElementById("addImageBtn");

// Edit mode if there is an id in the address
const listingId = new URLSearchParams(window.location.search).get("id");
const isEdit = Boolean(listingId);

/**
 * Shows a preview of the image when a URL is pasted or typed.
 * The preview is hidden while the field is empty or the link doesn't work.
 * @param {HTMLInputElement} input - The URL field.
 * @param {HTMLImageElement} img - The image that shows the preview.
 */
function setupPreview(input, img) {
  // Only show the image once it has loaded, hide it if the link is broken
  img.addEventListener("load", () => img.classList.remove("hidden"));
  img.addEventListener("error", () => img.classList.add("hidden"));

  input.addEventListener("input", () => {
    const url = input.value.trim();
    if (url) {
      img.src = url;
    } else {
      img.removeAttribute("src");
      img.classList.add("hidden");
    }
  });
}

/**
 * Adds a new row with a thumbnail, a URL field and a remove button.
 * @param {string} [url=""] - An image URL to fill in (used in edit mode).
 */
function addImageRow(url = "") {
  const row = document.createElement("div");
  row.className = "flex items-center gap-3";
  row.innerHTML = `
    <div class="size-14 shrink-0 overflow-hidden rounded-lg bg-subtle">
      <img src="" alt="" class="hidden size-full object-cover" />
    </div>
    <input
      type="url"
      placeholder="https://..."
      aria-label="Extra image URL"
      class="image-url input"
    />
    <button
      type="button"
      aria-label="Remove image"
      class="flex size-11 shrink-0 items-center justify-center rounded-lg text-text-muted hover:bg-subtle hover:text-error"
    >
            ${closeIcon()}
    </button>
  `;

  const input = row.querySelector("input");
  setupPreview(input, row.querySelector("img"));

  row.querySelector("button").addEventListener("click", () => {
    row.remove();
    addImageBtn.focus(); // keep keyboard users in the same place
  });

  imageRows.append(row);

  if (url) {
    // Edit mode: fill in the URL and show the thumbnail
    input.value = url;
    input.dispatchEvent(new Event("input"));
  } else {
    input.focus(); // ready to paste
  }
}

setupPreview(mainImageUrl, mainPreview);
// Arrow function, so the click event isn't passed in as the url
addImageBtn.addEventListener("click", () => addImageRow());

/**
 * Reads the values from the form.
 * @returns {Object} The form values.
 */
function getFormValues() {
  // All image fields have the class "image-url". Skip empty ones.
  const imageUrls = [...document.querySelectorAll(".image-url")]
    .map((input) => input.value.trim())
    .filter((url) => url !== "");

  return {
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    category: document.getElementById("category").value,
    condition: document.getElementById("condition").value,
    endsAt: document.getElementById("endsAt").value,
    imageUrls,
  };
}

/**
 * Hides all error messages and removes the red "invalid" marks.
 */
function clearErrors() {
  form.querySelectorAll("[id$='Error']").forEach((error) => {
    error.classList.add("hidden");
  });
  form.querySelectorAll("[aria-invalid]").forEach((field) => {
    field.removeAttribute("aria-invalid");
  });
}

/**
 * Shows an error under a field and marks the field as invalid.
 * @param {string} fieldId - The id of the field, e.g. "title".
 * @param {string} text - The error message.
 */
function showFieldError(fieldId, text) {
  showMessage(document.getElementById(`${fieldId}Error`), text);
  document.getElementById(fieldId).setAttribute("aria-invalid", "true");
}

/**
 * Checks the form values and shows errors under the fields.
 * @param {Object} values - The values from getFormValues().
 * @returns {boolean} True if everything is OK.
 */
function validateForm(values) {
  clearErrors();
  let isValid = true;

  if (!values.title) {
    showFieldError("title", "Please give your listing a title.");
    isValid = false;
  }
  if (!values.category) {
    showFieldError("category", "Please choose a category.");
    isValid = false;
  }
  if (!values.condition) {
    showFieldError("condition", "Please choose a condition.");
    isValid = false;
  }

  // The end date is locked in edit mode, so only check it when creating
  if (!isEdit) {
    if (!values.endsAt) {
      showFieldError("endsAt", "Please choose when the auction ends.");
      isValid = false;
    } else if (new Date(values.endsAt) <= new Date()) {
      showFieldError("endsAt", "The end date must be in the future.");
      isValid = false;
    }
  }

  return isValid;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = getFormValues();

  if (!validateForm(values)) {
    // Move focus to the first field with an error
    form.querySelector("[aria-invalid='true']")?.focus();
    return;
  }

  // Build the object the API wants
  const listing = {
    title: values.title,
    description: values.description,
    tags: [values.category, values.condition],
    // Alt text is made from the title, e.g. "Green sweater - image 1"
    media: values.imageUrls.map((url, index) => ({
      url,
      alt: `${values.title} - image ${index + 1}`,
    })),
  };

  // The end date can only be set when creating
  if (!isEdit) {
    listing.endsAt = new Date(values.endsAt).toISOString();
  }

  submitBtn.disabled = true; // stops double clicks while sending

  try {
    const { data } = isEdit
      ? await updateListing(listingId, listing)
      : await createListing(listing);
    // Go to the listing's page
    window.location.href = `${import.meta.env.BASE_URL}listing/?id=${data.id}`;
  } catch (error) {
    const action = isEdit ? "save changes" : "create listing";
    showMessage(formMessage, `Could not ${action}. ${error.message}`);
    submitBtn.disabled = false;
  }
});

/**
 * Picks the option in a dropdown that matches one of the listing's tags.
 * @param {string} selectId - The id of the dropdown, e.g. "category".
 * @param {string[]} tags - The listing's tags.
 */
function selectFromTags(selectId, tags = []) {
  const select = document.getElementById(selectId);
  const options = [...select.options].map((option) => option.value);
  select.value = tags.find((tag) => options.includes(tag)) ?? "";
}

/**
 * Turns an API date into the format a datetime-local field wants,
 * in the user's own time zone, e.g. "2026-12-10T19:00".
 * @param {string} isoDate - The date from the API.
 * @returns {string} The date for the field.
 */
function toLocalInputValue(isoDate) {
  const date = new Date(isoDate);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

/**
 * Fills in the form with the listing's values.
 * @param {Object} listing - A listing from the API.
 */
function fillForm(listing) {
  document.getElementById("title").value = listing.title;
  document.getElementById("description").value = listing.description ?? "";
  selectFromTags("category", listing.tags);
  selectFromTags("condition", listing.tags);

  // Show the end date, but lock it
  const endsAt = document.getElementById("endsAt");
  endsAt.value = toLocalInputValue(listing.endsAt);
  endsAt.disabled = true;
  endsAt.insertAdjacentHTML(
    "afterend",
    `<p class="mt-1.5 text-xs text-text-muted">The end date can't be changed.</p>`,
  );

  // First image goes in the main field, the rest get their own rows
  const [firstImage, ...otherImages] = listing.media ?? [];
  if (firstImage) {
    mainImageUrl.value = firstImage.url;
    mainImageUrl.dispatchEvent(new Event("input"));
  }
  otherImages.forEach((image) => addImageRow(image.url));
}

/**
 * Shows the Delete button if the listing has no bids, and makes it work.
 * @param {Object} listing - A listing from the API.
 */
function setupDelete(listing) {
  const deleteBtn = document.getElementById("deleteBtn");

  // Listings with bids can't be deleted
  if (listing.bids?.length) return;

  deleteBtn.classList.remove("hidden");

  deleteBtn.addEventListener("click", async () => {
    const confirmed = await confirmModal({
      title: "Delete this listing?",
      message: `"${listing.title}" will be removed. This can't be undone.`,
    });
    if (!confirmed) return;

    deleteBtn.disabled = true;
    try {
      await deleteListing(listing.id);
      window.location.href = `${import.meta.env.BASE_URL}profile/`;
    } catch (error) {
      showMessage(formMessage, `Could not delete listing. ${error.message}`);
      deleteBtn.disabled = false;
    }
  });
}

/**
 * In edit mode: changes the texts, loads the listing and fills in the form.
 */
async function initEdit() {
  if (!isEdit) return;

  document.getElementById("formHeading").textContent = "Edit listing";
  submitBtn.textContent = "Save changes";
  document.title = "Re:Market | Edit Listing";

  try {
    const { data: listing } = await getListing(listingId);

    // Only the seller can edit
    const user = load("user");
    if (user?.name !== listing.seller?.name) {
      showMessage(formMessage, "You can only edit your own listings.");
      submitBtn.disabled = true;
      return;
    }

    fillForm(listing);
    setupDelete(listing);
  } catch (error) {
    showMessage(formMessage, `Could not load the listing. ${error.message}`);
    submitBtn.disabled = true;
  }
}

initEdit();
