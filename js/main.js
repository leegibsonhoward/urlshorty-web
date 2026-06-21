const urlForm = document.querySelector(".url-form");
const originalUrlInput = document.querySelector("#originalUrl");

/**
 * Handles the URL form submission.
 *
 * @param {SubmitEvent} event - The form submission event.
 */
async function handleUrlFormSubmit(event) {
  event.preventDefault();

  const originalUrl = originalUrlInput.value.trim();

  try {
    const shortUrl = await createShortUrl(originalUrl);

    displayShortUrl(shortUrl);
  
  } catch (error) {
    
    console.error(error);
  
  }

}

urlForm.addEventListener("submit", handleUrlFormSubmit);