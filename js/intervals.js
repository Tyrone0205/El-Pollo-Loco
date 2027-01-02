// Central game lifecycle cleanup
const intervalIds = new Set();

function startGameInterval(callback, delay) {
    const intervalId = setInterval(callback, delay);
    intervalIds.add(intervalId);
    return intervalId;
}

function stopGameInterval(intervalId) {
    clearInterval(intervalId);
    intervalIds.delete(intervalId);
}

function stopGameIntervals() {
    intervalIds.forEach(id => clearInterval(id));
    intervalIds.clear();
}

