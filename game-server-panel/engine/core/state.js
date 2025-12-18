let currentState = 'OFFLINE';

function getState() {
  return currentState;
}

function setState(newState) {
  currentState = newState;
  return currentState;
}

module.exports = {
  getState,
  setState
};
