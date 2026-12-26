/**
 * Drop-In Spreadsheet & CSV Formula-Injection Guard (OWASP CSV Injection Mitigation)
 * Works in n8n Code nodes, Node.js, and Google Apps Script.
 */

function sanitizeForSpreadsheet(rawValue, maxLength) {
  const limit = maxLength || 1000;
  let clean = String(rawValue || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

  // Prefix a single quote if value begins with a spreadsheet formula trigger (=, +, -, @, |)
  if (/^[=+\-@|]/.test(clean)) {
    clean = "'" + clean;
  }
  return clean.slice(0, limit);
}
