const playerName = document.getElementById('player-name');
const wins = document.getElementById('wins');
const ties = document.getElementById('ties');
const loses = document.getElementById('loses');
const playerResult = document.getElementById('player-result');
const playerNameInput = document.getElementById('player-name-input');
const submitName = document.getElementById('submit');
const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const resetScoreRecords = document.getElementById('reset-score');
const resetPlayerRecords = document.getElementById('reset-player');
const computerResult = document.getElementById('computer-result');

let score = JSON.parse(localStorage.getItem('score')) || { win: 0, tie: 0, lose: 0 };
let name = localStorage.getItem('localName') || 'STRANGER';
let result = "";

playerName.innerText = name.toUpperCase();
updateUI();

function getPlayerName() {
  const newName = playerNameInput.value.trim() || 'STRANGER';
  playerName.innerText = newName.toUpperCase();
  localStorage.setItem('localName', newName);
}

function computerMoveSelector() {
  const moves = ['rock', 'paper', 'scissors'];
  const emojis = { rock: '✊', paper: '🖐️', scissors: '✌️' };
  const choice = moves[Math.floor(Math.random() * 3)];
  computerResult.innerText = emojis[choice];
  return choice;
}

function playRound(playerMove) {
  const computerMove = computerMoveSelector();
  if (playerMove === computerMove) {
    score.tie++; result = "TIE";
  } else if (
    (playerMove === "rock" && computerMove === "scissors") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissors" && computerMove === "paper")
  ) {
    score.win++; result = "WIN";
  } else {
    score.lose++; result = "LOSE";
  }
  localStorage.setItem('score', JSON.stringify(score));
  updateUI();
}

function resetScore() {
  score = { win: 0, tie: 0, lose: 0 };
  localStorage.setItem('score', JSON.stringify(score));
  updateUI();
}

function resetPlayer() {
  resetScore();
  playerName.innerText = "STRANGER";
  localStorage.setItem('localName', 'STRANGER');
}

function updateUI() {
  wins.innerText = score.win;
  ties.innerText = score.tie;
  loses.innerText = score.lose;

  // Reset classes (and force reflow for animation replay)
  playerResult.classList.remove("result-win", "result-lose", "result-tie");
  void playerResult.offsetWidth; // <-- magic trick to restart animation

  // Apply correct class
  if (result === "WIN") {
    playerResult.innerText = `RESULT: ${result}`;
    playerResult.classList.add("result-win");
  } else if (result === "LOSE") {
    playerResult.innerText = `RESULT: ${result}`;
    playerResult.classList.add("result-lose");
  } else if (result === "TIE") {
    playerResult.innerText = `RESULT: ${result}`;
    playerResult.classList.add("result-tie");
  } else {
    playerResult.innerText = "RESULT";
  }
}


submitName.addEventListener('click', getPlayerName);
rock.addEventListener('click', () => playRound("rock"));
paper.addEventListener('click', () => playRound("paper"));
scissors.addEventListener('click', () => playRound("scissors"));
resetScoreRecords.addEventListener('click', resetScore);
resetPlayerRecords.addEventListener('click', resetPlayer);
