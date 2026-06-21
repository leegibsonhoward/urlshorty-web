const urlForm = document.querySelector(".url-form");
const originalUrlInput = document.querySelector("#originalUrl");

/**
 * Handles the URL form submission.
 *
 * @param {SubmitEvent} event - The form submission event.
 */
function handleUrlFormSubmit(event) {
  event.preventDefault();

  const originalUrl = originalUrlInput.value.trim();

  console.log("Submitted URL:", originalUrl);
}

urlForm.addEventListener("submit", handleUrlFormSubmit);