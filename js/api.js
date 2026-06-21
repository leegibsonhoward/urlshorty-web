/**
 * Creates a shortened URL using the UrlShorty API.
 *
 * @param {string} originalUrl - The original long URL to shorten.
 * @returns {Promise<object>} The created shortened URL response.
 */
async function createShortUrl(originalUrl) {
  const response = await fetch(`${APP_CONFIG.apiBaseUrl}/api/urls`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ originalUrl })
  });

  if (!response.ok) {
    throw new Error("Failed to create short URL");
  }

  return response.json();
}