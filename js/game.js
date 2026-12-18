const cells = document.querySelectorAll(".game-cell");
const gameStatus = document.getElementById("gameStatus");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");
const drawScore = document.getElementById("drawScore");

const currentYear = document.getElementById("currentYear");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameStarted = false;

let xWins = 0;
let oWins = 0;
let draws = 0;

let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function startGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameStarted = true;

    gameStatus.textContent = "Player X's turn";

    for (let i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
        cells[i].disabled = false;
    }
}

function checkWinner() {

    for (let i = 0; i < winningCombinations.length; i++) {

        let first = winningCombinations[i][0];
        let second = winningCombinations[i][1];
        let third = winningCombinations[i][2];

        if (board[first] == currentPlayer &&
            board[second] == currentPlayer &&
            board[third] == currentPlayer) {

            return true;
        }
    }

    return false;
}

function makeMove(position) {

    if (gameStarted == false) {
        return;
    }

    if (board[position] != "") {
        return;
    }

    board[position] = currentPlayer;
    cells[position].textContent = currentPlayer;
    cells[position].disabled = true;

    if (checkWinner() == true) {

        gameStatus.textContent = "Player " + currentPlayer + " wins!";

        if (currentPlayer == "X") {
            xWins = xWins + 1;
            xScore.textContent = xWins;
        } else {
            oWins = oWins + 1;
            oScore.textContent = oWins;
        }

        gameStarted = false;

        for (let i = 0; i < cells.length; i++) {
            cells[i].disabled = true;
        }

        return;
    }

    let boardFull = true;

    for (let i = 0; i < board.length; i++) {
        if (board[i] == "") {
            boardFull = false;
        }
    }

    if (boardFull == true) {

        gameStatus.textContent = "It's a draw!";

        draws = draws + 1;
        drawScore.textContent = draws;

        gameStarted = false;

        return;
    }

    if (currentPlayer == "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    gameStatus.textContent = "Player " + currentPlayer + "'s turn";
}

for (let i = 0; i < cells.length; i++) {

    cells[i].disabled = true;

    cells[i].addEventListener("click", function() {
        makeMove(i);
    });
}

startButton.addEventListener("click", function() {
    startGame();
});

restartButton.addEventListener("click", function() {
    startGame();
});

currentYear.textContent = new Date().getFullYear();
