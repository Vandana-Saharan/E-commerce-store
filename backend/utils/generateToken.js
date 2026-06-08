const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token signed with the user's MongoDB ID.
 * @param {string} id - The MongoDB ID of the user.
 * @returns {string} - The signed JWT token.
 */
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables');
  }

  // Token expires in 30 days
  return jwt.sign({ id }, secret, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
