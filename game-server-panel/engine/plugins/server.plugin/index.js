const { spawn } = require('child_process');
const state = require('../../core/state');

let serverProcess = null;

function handle({ intent, mode, value }) {
  const currentState = state.getState();

  // === CEK STATUS ===
  if (intent === 'server.status') {
    return {
      running: serverProcess !== null,
      state: currentState
    };
  }

  // === START SERVER ===
if (intent === 'server.start' && mode === 'execute') {

  // 🔒 HARD LOCK
  if (currentState === 'MAINTENANCE') {
    return {
      error: 'DITOLAK: Server dalam MAINTENANCE'
    };
  }

  if (currentState !== 'ONLINE') {
    return {
      error: `DITOLAK: State harus ONLINE, sekarang ${currentState}`
    };
  }

  if (serverProcess) {
    return { message: 'Server sudah berjalan' };
  }

  serverProcess = spawn('node', ['game/server/server.js'], {
    stdio: 'inherit'
  });

  return {
    message: 'Server game dimulai',
    state: currentState
  };
}

  // === STOP SERVER ===
  if (intent === 'server.stop' && mode === 'execute') {
    if (!serverProcess) {
      return { message: 'Server belum berjalan' };
    }

    serverProcess.kill();
    serverProcess = null;

    state.setState('OFFLINE');
    return { message: 'Server game dihentikan', state: 'OFFLINE' };
  }

// === SET STATE MANUAL ===
  if (intent === 'server.state' && mode === 'execute') {
    const allowed = ['OFFLINE', 'ONLINE', 'MAINTENANCE'];

    if (!allowed.includes(value)) {
      return { error: 'State tidak valid' };
    }

    state.setState(value);
    return { message: 'State diubah', state: value };
  }

  return { error: 'Aksi tidak diizinkan' };
}

module.exports = { handle };
