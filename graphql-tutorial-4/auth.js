const jwt = require('jsonwebtoken');

// In production, set JWT_SECRET as an environment variable. The fallback is for local development only.
const SECRET = process.env.JWT_SECRET || 'VAN_HELSING_SECRET';

// Seal the user's id and role into a token that expires after 7 days
const createToken = (user) =>
  jwt.sign({ userId: user.id, role: user.role }, SECRET, { expiresIn: '7d' });

// Read the user from an "Authorization: Bearer <token>" header. Returns null if there is no valid token.
const getUser = (header = '') => {
  const token = header.replace('Bearer ', '');
  if (!token) return null;
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null; // expired, or tampered with
  }
};

module.exports = { createToken, getUser };
