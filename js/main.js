const urlForm = document.querySelector(".url-form");
const originalUrlInput = document.querySelector("#originalUrl");
const submitButton = document.querySelector(".submit-button");

/**
 * Adds https:// to a URL when no protocol is provided.
 *
 * @param {string} value - The URL entered by the user.
 * @returns {string} The normalized URL.
 */
function normalizeUrl(value) {
  const trimmedValue = value.trim();

  if (
    trimmedValue.startsWith("http://") ||
    trimmedValue.startsWith("https://")
  ) {
    return trimmedValue;
  }

  return `https://${trimmedValue}`;
}

/**
 * Checks whether a value is a valid HTTP or HTTPS URL with a hostname.
 *
 * @param {string} value - The URL to validate.
 * @returns {boolean} True if the URL is valid.
 */
function isValidUrl(value) {
  try {
    const url = new URL(value);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

async function handleUrlFormSubmit(event) {
  event.preventDefault();

  let originalUrl = originalUrlInput.value.trim();

  clearError();

  originalUrl = normalizeUrl(originalUrl);

  if (!isValidUrl(originalUrl)) {
    displayError("Please enter a valid URL.");

    return;
  }

  submitButton.textContent = "Creating...";
  submitButton.disabled = true;

  try {
    const shortUrl = await createShortUrl(originalUrl);

    displayShortUrl(shortUrl);
  } catch (error) {
    displayError("Unable to create short URL. Please try again.");
  } finally {
    submitButton.textContent = "Create Short URL";
    submitButton.disabled = false;
  }
}

urlForm.addEventListener("submit", handleUrlFormSubmit);