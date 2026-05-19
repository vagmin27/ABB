const { MACHINES } = require('../data/machineProfiles');

const shutdownState = {};
MACHINES.forEach(m => { shutdownState[m.id] = false; });

function setShutdownState(machineId, isShutdown) {
  if (shutdownState.hasOwnProperty(machineId)) {
    shutdownState[machineId] = isShutdown;
    return true;
  }
  return false;
}

function getShutdownState(machineId) {
  return shutdownState[machineId] || false;
}

function getAllShutdownStates() {
  return { ...shutdownState };
}

module.exports = {
  setShutdownState,
  getShutdownState,
  getAllShutdownStates,
};
