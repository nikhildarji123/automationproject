function rateLimiter(req, res, next) {
  // TODO: replace with Redis-backed limiter (e.g., rate-limiter-flexible)
  next();
}

module.exports = { rateLimiter };
