function authMiddleware(req, res, next) {
  if (req.path === '/health') return next();
  // TODO: validate JWT / session
  next();
}

module.exports = { authMiddleware };
