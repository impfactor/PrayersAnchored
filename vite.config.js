const { defineConfig } = require('vite');

module.exports = defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy/index.html',
        privacyRedirect: 'privacy.html',
      },
    },
  },
});
