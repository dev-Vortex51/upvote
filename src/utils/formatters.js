/**
 * Format a timestamp as a relative time string (e.g., "2h ago", "3d ago")
 * @param {Date} date - The date to format
 * @returns {string} A human-readable relative time string
 */
export function timeAgo(date) {
  const seconds = Math.floor((Date.now() - date) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  return `${Math.floor(hours / 24)}d ago`;
}

/**
 * Truncate text to a maximum length, adding an ellipsis if needed
 * @param {string} text - The text to truncate
 * @param {number} maxLen - Maximum length before truncation
 * @returns {string} Truncated text with ellipsis if needed
 */
export function truncate(text, maxLen) {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + "…";
}
