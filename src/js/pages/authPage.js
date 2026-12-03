import { register, login } from "../api/auth.js";
import {
  isValidEmail,
  isValidUsername,
  isValidPassword,
} from "../utils/validation.js";
import { showMessage } from "../ui/messages.js";

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

/**
 * Styles a tab button as active or inactive.
 * @param {HTMLButtonElement} button - The tab button to style.
 * @param {boolean} isActive - True if this tab is the one being shown.
 */
function setTabStyle(button, isActive) {
  button.classList.toggle("text-primary", isActive);
  button.classList.toggle("border-primary", isActive);
  button.classList.toggle("text-text-muted", !isActive);
  button.classList.toggle("border-transparent", !isActive);
}

/**
 * Switches between the Login and Register forms.
 * @param {string} tab - The tab to display.
 */
function showTab(tab) {
  const isLogin = tab === "login";
  loginForm.classList.toggle("hidden", !isLogin);
  registerForm.classList.toggle("hidden", isLogin);
  setTabStyle(loginTab, isLogin);
  setTabStyle(registerTab, !isLogin);
}

loginTab.addEventListener("click", () => showTab("login"));
registerTab.addEventListener("click", () => showTab("register"));

/** Handles user registration.
 * @param {Event} event - The form submission event.
 * @returns {Promise<void>} A promise that resolves when the registration is complete.
 */
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("registerUsername").value.trim();
  const email = document
    .getElementById("registerEmail")
    .value.trim()
    .toLowerCase();
  const password = document.getElementById("registerPassword").value;

  // Check the input before sending it to the API
  if (!isValidUsername(name)) {
    return showMessage(
      registerMessage,
      "User name can only have letters, numbers and underscores.",
    );
  }
  if (!isValidEmail(email)) {
    return showMessage(
      registerMessage,
      "Use your @stud.noroff.no email address.",
    );
  }
  if (!isValidPassword(password)) {
    return showMessage(
      registerMessage,
      "Password must be at least 8 characters.",
    );
  }

  try {
    await register(name, email, password);
    // Go to the login tab with the email already filled in
    showTab("login");
    document.getElementById("loginEmail").value = email;
    showMessage(
      loginMessage,
      "Account created! You can log in now.",
      "success",
    );
  } catch (error) {
    showMessage(registerMessage, error.message);
  }
});

/** Handles user login.
 * @param {Event} event - The form submission event.
 * @returns {Promise<void>} A promise that resolves when the login is complete.
 */
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document
    .getElementById("loginEmail")
    .value.trim()
    .toLowerCase();
  const password = document.getElementById("loginPassword").value;

  try {
    await login(email, password);
    window.location.href = "../index.html";
  } catch (error) {
    showMessage(loginMessage, error.message);
  }
});
