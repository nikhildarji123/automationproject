function requestLogger(req, res, next) {
  console.log(`[gateway] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = { requestLogger };
