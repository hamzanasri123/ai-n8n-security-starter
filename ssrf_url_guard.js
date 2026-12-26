/**
 * Drop-In SSRF URL Guard (2027 Edition)
 * Works in BOTH n8n Code nodes AND Google Apps Script (no `new URL()` dependency).
 *
 * Blocks: raw IPv4/IPv6, octal/hex/decimal IPs, localhost, .internal/.local/.arpa,
 * cloud metadata hosts (169.254.169.254 / metadata.google.internal),
 * embedded URL credentials (user:pass@host), non-HTTP(S) schemes, and non-standard ports.
 */

function validatePublicUrl(rawInput) {
  if (!rawInput) return null;
  let candidate = String(rawInput).replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!candidate || candidate.length > 2048) return null;

  // Reject non-HTTP(S) schemes such as file:, javascript:, data:, ftp:, gopher:
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate) && !/^https?:\/\//i.test(candidate)) {
    return null;
  }
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = 'https://' + candidate;
  }

  const m = candidate.match(/^(https?):\/\/([^\/\?#@:\s]+)(?::(80|443))?(\/[^\s#]*)?$/i);
  if (!m) return null;

  const protocol = m[1].toLowerCase();
  const host = m[2].toLowerCase().replace(/\.$/, '');
  const port = m[3] || '';
  const path = m[4] || '/';

  if ((protocol === 'https' && port === '80') || (protocol === 'http' && port === '443')) {
    return null;
  }
  if (host.length > 253) return null;

  // Enforce multi-label public domain ending in alphabetic TLD (>=2 chars)
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(host)) {
    return null;
  }
  if (!/\.[a-z]{2,}$/.test(host)) return null;

  const blockedExact = ['localhost', 'metadata.google.internal', 'metadata.goog', 'instance-data'];
  const blockedSuffixes = [
    '.localhost', '.local', '.internal', '.arpa', '.home.arpa',
    '.lan', '.corp', '.intranet', '.localdomain', '.invalid', '.test', '.example'
  ];

  if (blockedExact.indexOf(host) !== -1) return null;
  for (let i = 0; i < blockedSuffixes.length; i++) {
    if (host.endsWith(blockedSuffixes[i])) return null;
  }

  return protocol + '://' + host + path;
}
