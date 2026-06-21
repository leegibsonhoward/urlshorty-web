/**
 * Displays the newly created short URL.
 *
 * @param {object} shortUrl - The created URL object.
 */
function displayShortUrl(shortUrl) {
  const resultElement = document.querySelector("#result");

  resultElement.innerHTML = `
  <div class="result-content">
    <a
      href="${shortUrl.shortUrl}"
      target="_blank"
      rel="noopener noreferrer"
    >
      ${shortUrl.shortUrl}
    </a>

    <button
      class="copy-button"
      data-url="${shortUrl.shortUrl}"
      type="button"
    >
      Copy
    </button>
  </div>
`;

const copyButton = resultElement.querySelector(".copy-button");

copyButton.addEventListener("click", handleCopyButtonClick);
}

/**
 * Copies a short URL to the clipboard.
 *
 * @param {MouseEvent} event - The click event.
 */
async function handleCopyButtonClick(event) {
  const button = event.currentTarget;
  const url = button.dataset.url;

  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const textArea = document.createElement("textarea");

    textArea.value = url;
    document.body.appendChild(textArea);
    textArea.select();

    document.execCommand("copy");

    textArea.remove();
  }

  button.textContent = "Copied!";
  button.disabled = true;

  setTimeout(() => {
    button.textContent = "Copy";
    button.disabled = false;
  }, 4000);
}