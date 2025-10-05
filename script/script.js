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
let computerMove = ''
let playerMove = ''
let result = ''

// Populate score if saved previously or default to 0
let score = JSON.parse(localStorage.getItem('score')) || { win: 0, tie: 0, lose: 0 };
wins.innerText = `${score.win}`;
ties.innerText = `${score.tie}`;
loses.innerText =`${score.lose}`;

// Populate name if saved previously
let name = localStorage.getItem('localName') || 'Stranger';
playerName.innerText = name.toUpperCase();

function getPlayerName() {
    const name = playerNameInput.value.trim() || 'STRANGER';
    playerName.innerText = name.toUpperCase();
    const storedName = localStorage.setItem('localName', name);
}

function computerMoveSelector() {
    //set computer move
    let numb = Math.random();
    if (0 <= numb && numb < 1/3) {
        computerMove = 'rock';
        computerResult.innerText = '✊'
    } else if (1/3 <= numb && numb < 2/3 ) {
        computerMove = 'paper';
        computerResult.innerText = '🖐️'
    } else if (2/3 <= numb && numb < 1) {
        computerMove = 'scissors';
        computerResult.innerText = '✌️'
    }
}

function rockPlay(){
    playerMove = 'rock';
    computerMoveSelector();
    if (computerMove === 'paper') {
        score.lose += 1
        result = 'LOSE'
    } else if (computerMove === 'scissors') {
        score.win += 1
        result = 'WIN'
    } else if (computerMove === 'rock') {
        score.tie += 1
        result = 'TIE'
    }
    localStorage.setItem('score', JSON.stringify(score));
    playGame();
}

function paperPlay(){
    playerMove = 'paper';
    computerMoveSelector();
    if (computerMove === 'scissors') {
        score.lose += 1
        result = 'LOSE'
    } else if (computerMove === 'rock') {
        score.win += 1
        result = 'WIN'
    } else if (computerMove === 'paper') {
        score.tie += 1
        result = 'TIE'
    }
    localStorage.setItem('score', JSON.stringify(score));
    playGame();
}

function scissorsPlay(){
    playerMove = 'scissors'
    computerMoveSelector();
    if (computerMove === 'rock') {
        score.lose += 1
        result = 'LOSE'
    } else if (computerMove === 'paper') {
        score.win += 1
        result = 'WIN'
    } else if (computerMove === 'scissors') {
        score.tie += 1
        result = 'TIE'
    }
    localStorage.setItem('score', JSON.stringify(score));
    playGame();
}

function resetScore() {
    score.lose = 0;
    score.win = 0;
    score.tie = 0;
    localStorage.setItem('score', JSON.stringify(score));
    wins.innerText = `${score.win}`;
    ties.innerText = `${score.tie}`;
    loses.innerText =`${score.lose}`;
}

function resetPlayer() {
    score.lose = 0;
    score.win = 0;
    score.tie = 0;
    wins.innerText = `${score.win}`;
    ties.innerText = `${score.tie}`;
    loses.innerText =`${score.lose}`;
    localStorage.setItem('score', JSON.stringify(score));
    const storedName = localStorage.setItem('localName', 'Stranger');
    const name = localStorage.getItem('localName');
    playerName.innerText = name.toUpperCase();

}

function playGame () {
    wins.innerText = `${score.win}`
    ties.innerText = `${score.tie}`
    loses.innerText =`${score.lose}`
    playerResult.innerText = `RESULT: ${result}`

}
submitName.addEventListener('click', getPlayerName);
rock.addEventListener('click', rockPlay);
paper.addEventListener('click', paperPlay);
scissors.addEventListener('click', scissorsPlay);
resetScoreRecords.addEventListener('click', resetScore);
resetPlayerRecords.addEventListener('click', resetPlayer);