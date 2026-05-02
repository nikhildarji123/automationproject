function registerRoutes(app) {
  app.get('/health', (_, res) => {
    res.json({ status: 'ok', service: 'api-gateway' });
  });

  app.use('/api/users', proxyStub('user-service'));
  app.use('/api/products', proxyStub('product-service'));
  app.use('/api/workouts', proxyStub('workout-service'));
  app.use('/api/nutrition', proxyStub('nutrition-service'));
  app.use('/api/orders', proxyStub('order-service'));
  app.use('/api/progress', proxyStub('progress-analytics-service'));
  app.use('/api/recommendations', proxyStub('recommendation-service'));
  app.use('/api/payments', proxyStub('payment-service'));
}

function proxyStub(targetService) {
  return (req, res) => {
    res.status(501).json({
      error: 'Not implemented',
      targetService,
      path: req.originalUrl,
      message: 'Replace stub with service discovery + reverse proxy',
    });
  };
}

module.exports = { registerRoutes };
