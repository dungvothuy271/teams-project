const { createProxyMiddleware } = require('http-proxy-middleware');
module.exports = function (app) {
  app.use(
    createProxyMiddleware('/api', {
      // target: 'http://127.0.0.1:3001',
      // target: 'https://teams.osisbim.com',
      target: 'https://test.osisbim.com',
      changeOrigin: true,
    }),
  );
};
