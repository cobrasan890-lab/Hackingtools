const router = require('./core/router');

function runIntent(payload) {
  return router.route(payload);
}

module.exports = { runIntent };
