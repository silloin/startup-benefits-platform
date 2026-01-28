// src/utils/validators.js
// Email validation helper
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password strength validation
const isValidPassword = (password) => {
  // At least 6 characters
  return password && password.length >= 6;
};

module.exports = {
  isValidEmail,
  isValidPassword
};
