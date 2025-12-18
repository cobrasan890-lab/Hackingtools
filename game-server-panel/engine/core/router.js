const serverPlugin = require('../plugins/server.plugin');

function route(payload) {
  if (payload.intent.startsWith('server.')) {
    return serverPlugin.handle(payload);
  }
  return { error: 'Intent tidak dikenal' };
}

module.exports = { route };
