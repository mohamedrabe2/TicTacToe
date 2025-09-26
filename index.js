// Modern Tic-Tac-Toe Game Implementation
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("gameStatus");
const resetBtn = document.getElementById("resetButton");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

let currentPlayer = "X";
let gameActive = true;
let board = Array(9).fill("");
let scores = { X: 0, O: 0 };

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleCellClick(e) {
  const cell = e.target;
  const index = parseInt(cell.getAttribute("data-index"));
  if (!gameActive || board[index] !== "") return;
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.disabled = true;
  if (checkWin()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    scores[currentPlayer]++;
    updateScoreboard();
    endGame();
  } else if (board.every((cell) => cell !== "")) {
    statusText.textContent = "It's a draw!";
    endGame();
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin() {
  return winningConditions.some((condition) => {
    const [a, b, c] = condition;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function endGame() {
  gameActive = false;
  cells.forEach((cell) => (cell.disabled = true));
}

function updateScoreboard() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
updateScoreboard();
statusText.textContent = `Player ${currentPlayer}'s turn`;
