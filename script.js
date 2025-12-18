// Game State
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'O';
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

// Winning combinations
const winCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// Get DOM elements
const cells = document.querySelectorAll('.cell');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const newGameBtn = document.getElementById('newGameBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');
const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modalMessage');
const playAgainBtn = document.getElementById('playAgainBtn');

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
  cells.forEach(cell => cell.addEventListener('click', handleCellClick));
  newGameBtn.addEventListener('click', resetGame);
  resetScoreBtn.addEventListener('click', resetScore);
  playAgainBtn.addEventListener('click', closeModal);
});

function handleCellClick(e) {
  const cell = e.target;
  const index = cell.dataset.index;
  
  // Check if cell is already filled or game is not active
  if (gameBoard[index] !== '' || !gameActive) {
    return;
  }
  
  // Update game board
  gameBoard[index] = currentPlayer;
  
  // Update cell display
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  
  // Check for winner
  if (checkWinner()) {
    gameActive = false;
    if (currentPlayer === 'X') {
      scoreX++;
      modalMessage.textContent = '🎉 Player X Wins!';
    } else {
      scoreO++;
      modalMessage.textContent = '🎉 Player O Wins!';
    }
    scoreXDisplay.textContent = scoreX;
    scoreODisplay.textContent = scoreO;
    modal.classList.remove('hide');
    return;
  }
  
  // Check for draw
  if (gameBoard.every(cell => cell !== '')) {
    gameActive = false;
    modalMessage.textContent = '🤝 It\'s a Draw!';
    modal.classList.remove('hide');
    return;
  }
  
  // Switch player
  currentPlayer = currentPlayer === 'O' ? 'X' : 'O';
  updatePlayerDisplay();
}

function checkWinner() {
  for (let combo of winCombinations) {
    const [a, b, c] = combo;
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      // Highlight winning cells
      cells[a].classList.add('winner');
      cells[b].classList.add('winner');
      cells[c].classList.add('winner');
      return true;
    }
  }
  return false;
}

function updatePlayerDisplay() {
  currentPlayerDisplay.textContent = `Current: ${currentPlayer}`;
}

function resetGame() {
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'O';
  gameActive = true;
  
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'winner');
  });
  
  updatePlayerDisplay();
  closeModal();
}

function resetScore() {
  scoreX = 0;
  scoreO = 0;
  scoreXDisplay.textContent = scoreX;
  scoreODisplay.textContent = scoreO;
  resetGame();
}

function closeModal() {
  modal.classList.add('hide');
}