const START_TIME_SECONDS = 300;
let timeRemaining = { 1: START_TIME_SECONDS, 2: START_TIME_SECONDS };
let activePlayer = 0;
let intervalId = null;

const timeDisplay1 = document.getElementById("time-display-1");
const timeDisplay2 = document.getElementById("time-display-2");
const timerBlock1 = document.getElementById("timer1");
const timerBlock2 = document.getElementById("timer2");
const startPauseBtn = document.getElementById("start-pause-btn");
const messageModal = document.getElementById("message-modal");
const messageTitle = document.getElementById("message-title");
const messageBody = document.getElementById("message-body");

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

function updateDisplay() {
  timeDisplay1.textContent = formatTime(timeRemaining[1]);
  timeDisplay2.textContent = formatTime(timeRemaining[2]);

  [timerBlock1, timerBlock2].forEach((block) => {
    const player = parseInt(block.dataset.player);
    block.classList.remove("timer-active", "timer-expired");
    if (timeRemaining[player] <= 0) block.classList.add("timer-expired");
    else if (player === activePlayer) block.classList.add("timer-active");
  });

  startPauseBtn.textContent = intervalId
    ? "Pause"
    : activePlayer !== 0
    ? "Resume"
    : "Start";
}

function stopTimer() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function showGameOver(player) {
  stopTimer();
  activePlayer = 0;
  messageTitle.textContent = "Time Out!";
  messageBody.textContent = `Player ${player} has run out of time! Game over.`;
  messageModal.classList.add("active");
}

function closeModal() {
  messageModal.classList.remove("active");
}

function tick() {
  if (activePlayer === 0) return;
  timeRemaining[activePlayer]--;
  updateDisplay();
  if (timeRemaining[activePlayer] <= 0) showGameOver(activePlayer);
}

function toggleStartPause() {
  if (intervalId) stopTimer();
  else {
    if (activePlayer === 0) activePlayer = 1;
    intervalId = setInterval(tick, 1000);
  }
  updateDisplay();
}

function switchTurn(clickedPlayer) {
  if (intervalId && activePlayer !== 0) {
    if (clickedPlayer === activePlayer)
      activePlayer = clickedPlayer === 1 ? 2 : 1;
  } else if (!intervalId && activePlayer !== 0) {
    toggleStartPause();
    return;
  } else if (activePlayer === 0) {
    activePlayer = clickedPlayer === 1 ? 2 : 1;
    toggleStartPause();
    return;
  }
  updateDisplay();
}

function resetGame() {
  stopTimer();
  activePlayer = 0;
  timeRemaining = { 1: START_TIME_SECONDS, 2: START_TIME_SECONDS };
  messageModal.classList.remove("active");
  updateDisplay();
}

timerBlock1.addEventListener("click", () => switchTurn(1));
timerBlock2.addEventListener("click", () => switchTurn(2));
startPauseBtn.addEventListener("click", toggleStartPause);
document.getElementById("reset-btn").addEventListener("click", resetGame);
updateDisplay();
