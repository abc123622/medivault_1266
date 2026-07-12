const rateLimit = require('express-rate-limit');

// Strict limiter for login/signup — max 10 attempts per 15 minutes
exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { msg: 'Too many attempts. Please wait 15 minutes and try again.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// General limiter for all API routes — max 100 requests per minute
exports.apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { msg: 'Too many requests. Slow down.' },
});