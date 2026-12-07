// Create listing page: reads the form, checks the values and sends them to the API.

import { renderHeader } from "../ui/header.js";
import { requireLogin } from "../utils/authGuard.js";
import { createListing } from "../api/listings.js";
import { showMessage } from "../ui/messages.js";

if (requireLogin()) {
  renderHeader();
}

const form = document.getElementById("listingForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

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
  if (!values.endsAt) {
    showFieldError("endsAt", "Please choose when the auction ends.");
    isValid = false;
  } else if (new Date(values.endsAt) <= new Date()) {
    showFieldError("endsAt", "The end date must be in the future.");
    isValid = false;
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
    endsAt: new Date(values.endsAt).toISOString(),
  };

  submitBtn.disabled = true; // stops double clicks while sending

  try {
    const { data } = await createListing(listing);
    // Go to the new listing's page
    window.location.href = `${import.meta.env.BASE_URL}listing/?id=${data.id}`;
  } catch (error) {
    showMessage(formMessage, `Could not create listing. ${error.message}`);
    submitBtn.disabled = false;
  }
});
