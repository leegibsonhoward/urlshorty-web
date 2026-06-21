/**
 * Displays the newly created short URL.
 *
 * @param {object} shortUrl - The created URL object.
 */
function displayShortUrl(shortUrl) {
  const resultElement = document.querySelector("#result");

  resultElement.innerHTML = `
    <a href="${shortUrl.shortUrl}"
       target="_blank"
       rel="noopener noreferrer">
      ${shortUrl.shortUrl}
    </a>
  `;
}