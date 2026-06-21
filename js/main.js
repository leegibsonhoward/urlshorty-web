const urlForm = document.querySelector(".url-form");
const originalUrlInput = document.querySelector("#originalUrl");
const submitButton = document.querySelector(".submit-button");

/**
 * Handles the URL form submission.
 *
 * @param {SubmitEvent} event - The form submission event.
 */
async function handleUrlFormSubmit(event) {
  event.preventDefault();

  const originalUrl = originalUrlInput.value.trim();

  submitButton.textContent = "Creating...";
  submitButton.disabled = true;

  try {
    const shortUrl = await createShortUrl(originalUrl);

    displayShortUrl(shortUrl);
  } catch (error) {
    console.error(error);
  } finally {
    submitButton.textContent = "Create Short URL";
    submitButton.disabled = false;
  }
}

urlForm.addEventListener("submit", handleUrlFormSubmit);