const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],             // diagonals
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, Draw: 0 };

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');
const scoreDraw = document.getElementById('score-draw');
const restartBtn = document.getElementById('restart-btn');
const resetScoreBtn = document.getElementById('reset-score-btn');

function setStatus(msg, isWinner = false) {
  statusEl.textContent = msg;
  statusEl.className = 'status' + (isWinner ? ' winner' : '');
}

function checkWinner() {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], combo: [a, b, c] };
    }
  }
  if (board.every(cell => cell !== null)) return { winner: 'Draw', combo: [] };
  return null;
}

function handleClick(e) {
  const idx = parseInt(e.target.dataset.index);
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken', currentPlayer.toLowerCase());

  const result = checkWinner();
  if (result) {
    gameOver = true;
    if (result.winner === 'Draw') {
      setStatus("It's a draw!");
      scores.Draw++;
      scoreDraw.textContent = scores.Draw;
    } else {
      setStatus(`Player ${result.winner} wins!`, true);
      scores[result.winner]++;
      result.winner === 'X'
        ? (scoreX.textContent = scores.X)
        : (scoreO.textContent = scores.O);
      result.combo.forEach(i => cells[i].classList.add('winning'));
    }
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  setStatus(`Player ${currentPlayer}'s turn`);
}

function restartGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
  setStatus("Player X's turn");
}

function resetScore() {
  scores = { X: 0, O: 0, Draw: 0 };
  scoreX.textContent = 0;
  scoreO.textContent = 0;
  scoreDraw.textContent = 0;
  restartGame();
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
resetScoreBtn.addEventListener('click', resetScore);
