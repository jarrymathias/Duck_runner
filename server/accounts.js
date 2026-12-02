'use strict';
/* Players: no account, just a name kept in a session cookie (no database here). */
const crypto = require('crypto');

const NAME_RE = /^[\p{L}\p{N}_.' -]{2,20}$/u;
const SESSION_DAYS = 30;

/** Trims and squeezes spaces; returns the clean name, or null if it is not acceptable. */
function cleanName(raw) {
  if (typeof raw !== 'string') return null;
  const name = raw.trim().replace(/\s+/g, ' ');
  return NAME_RE.test(name) ? name : null;
}
const NAME_RULE = 'Your name: 2 to 20 characters, letters, digits, spaces, "_", "-", "." or "\'".';

const newSessionToken = () => crypto.randomBytes(32).toString('base64url');
const hashToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');

module.exports = { cleanName, NAME_RULE, newSessionToken, hashToken, SESSION_DAYS };
