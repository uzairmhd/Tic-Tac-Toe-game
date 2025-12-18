# 🎮 Tic Tac Toe Game

A modern, beautifully designed Tic Tac Toe game built with HTML, CSS, and JavaScript. Play against a friend and track your scores!

## ✨ Features

- **Modern UI/UX Design** - Clean, responsive interface with smooth animations
- **Score Tracking** - Keep track of wins for both players across multiple games
- **Real-time Player Indicator** - See whose turn it is at any time
- **Winner Highlighting** - Winning cells pulse with a gradient animation
- **Draw Detection** - Game detects when the board is full with no winner
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Smooth Animations** - Beautiful transitions and effects throughout the game
- **Easy Reset** - Quick buttons to start a new game or reset scores

## 🎯 How to Play

1. **Start Playing** - Click any cell on the 3x3 board to place your mark
2. **Players Alternate** - Player O goes first, then Player X
3. **Win Condition** - Get three of your marks in a row (horizontally, vertically, or diagonally)
4. **New Game** - Click the "New Game" button to play another round
5. **Reset Scores** - Click "Reset Score" to clear all accumulated points

## 🎮 Game Rules

- Two players take turns
- Player O starts first
- Mark an empty cell with your symbol (O or X)
- First player to get 3 marks in a row wins
- If all cells are filled with no winner, the game is a draw
- Scores are kept between games

## 📂 File Structure

```
Tic Tac Toe Game/
├── index.html      # Main HTML structure
├── style.css       # Game styling and animations
├── script.js       # Game logic and interactions
└── README.md       # This file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (Vanilla)** - Pure JavaScript, no dependencies

## 🎨 Design Features

### Color Scheme

- **Purple Gradient** (#667eea to #764ba2) - Primary color
- **White** - Game board background
- **Light Gray** - Secondary elements
- **Pink-Red Gradient** - Winner highlight

### Animations

- Slide-in animation when page loads
- Smooth hover effects on cells
- Pulse animation for winning cells
- Modal bounce effect for game results

## 💻 How to Run

1. Open `index.html` in your web browser
2. The game will load with a fresh board
3. Start playing!

No installation or dependencies required - just open and play!

## 🎯 Winning Combinations

The game detects wins in 8 different ways:

```
1 2 3       1 4 7       1 5 9
-----       ----- ---   ----- ---
4 5 6   +   2 5 8  +    2 5 8  +   3 5 7
-----       ----- ---   ----- ---
7 8 9       3 6 9       9 8 7
```

## 🔧 Game Logic

The game uses:

- A **gameBoard array** to store the current state of each cell
- **Win combinations** to check for winning patterns
- **Game state flags** to track if the game is active
- **Score tracking** to maintain player statistics across games

## 📱 Browser Compatibility

Works on all modern browsers:

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Mobile browsers ✅

## 🚀 Future Enhancements

Possible improvements for future versions:

- AI opponent mode (Easy, Medium, Hard)
- Sound effects
- Game statistics and history
- Difficulty levels
- Multiplayer online support
- Dark mode theme
- Keyboard controls

## 📝 License

This project is free to use and modify. Enjoy!

## 👨‍💻 Developer Notes

The game is built with clean, maintainable code:

- Clear separation of concerns (HTML structure, CSS styling, JS logic)
- Descriptive variable and function names
- Well-organized game state management
- Responsive and accessible design

## 🎉 Enjoy the Game!

Have fun playing! Feel free to share this game with friends and family.

---

**Last Updated:** December 18, 2025
