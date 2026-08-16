// MINI PAC-MAN CODE TOUR
// 1. We make a map.  2. The player presses a key.  3. Things move.
// 4. We check for a win or loss.  5. We draw the updated game.
//
// The board is a grid. Each letter below is one square.
// # = wall, . = dot, P = player starting spot, G = ghost starting spot.
const map = [
  "##############",
  "#P....#......#",
  "#.##.#.####.#",
  "#....#....#.#",
  "####.####.#.#",
  "#......#..#.#",
  "#.####.#.##.#",
  "#.#..G.#....#",
  "#.#.######.##",
  "#............#",
  "##############",
];

// Get the parts of index.html that JavaScript needs to change.
const canvas = document.querySelector("#game");
// "pen" is like a digital paintbrush for drawing in the canvas.
const pen = canvas.getContext("2d");
const scoreText = document.querySelector("#score");
const dotsText = document.querySelector("#dots-left");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restart");
// Every map square is 36 pixels wide and tall.
const SIZE = 36;
// A direction is an instruction for how much x (sideways) and y (up/down) change.
// For example, x: 1 means "move one square to the right."
const directions = {
  ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
};

// These are the game's memory. They change while the game is being played.
let board, player, ghost, score, gameOver, playerDirection, timer;

function newGame() {
  // split("") changes each text row into separate squares that we can edit.
  board = map.map(row => row.split(""));
  score = 0;
  gameOver = false;
  playerDirection = { x: 1, y: 0 };
  // Look through every square to find where P and G start.
  // x is the column number; y is the row number.
  board.forEach((row, y) => row.forEach((tile, x) => {
    // After saving their places, replace P and G with empty path squares.
    if (tile === "P") { player = { x, y }; board[y][x] = " "; }
    if (tile === "G") { ghost = { x, y }; board[y][x] = " "; }
  }));
  message.textContent = "Ready? Pick a direction to start!";
  // Stop an old ghost timer (if there is one), then make the ghost move regularly.
  clearInterval(timer);
  timer = setInterval(moveGhost, 440);
  draw();
}

// Return true when a spot is outside the map or is a wall.
function isWall(x, y) { return !board[y] || board[y][x] === "#"; }

// Count every dot that has not been eaten yet.
function dotsLeft() { return board.flat().filter(tile => tile === ".").length; }

function movePlayer(direction) {
  // Do not let the player keep moving after the game ends.
  if (gameOver) return;
  // Remember the direction so Pac-Man's mouth points the right way.
  playerDirection = direction;
  const nextX = player.x + direction.x;
  const nextY = player.y + direction.y;
  // A wall blocks movement, so leave the player where they are.
  if (isWall(nextX, nextY)) return;
  player = { x: nextX, y: nextY };
  // If Pac-Man landed on a dot, erase it and add ten points.
  if (board[player.y][player.x] === ".") {
    board[player.y][player.x] = " ";
    score += 10;
  }
  message.textContent = "Keep munching!";
  checkGame(); // Did Pac-Man meet the ghost or eat the final dot?
  draw();      // Paint the latest version of the game.
}

function moveGhost() {
  if (gameOver) return;
  // Try every open neighboring square, then choose one at random.
  // This gives the ghost a simple, slightly unpredictable brain.
  const choices = Object.values(directions).filter((dir, index, array) =>
    array.findIndex(other => other.x === dir.x && other.y === dir.y) === index &&
    !isWall(ghost.x + dir.x, ghost.y + dir.y)
  );
  // Math.random picks a decimal. Math.floor turns it into a choice number.
  const direction = choices[Math.floor(Math.random() * choices.length)];
  ghost.x += direction.x;
  ghost.y += direction.y;
  checkGame();
  draw();
}

function checkGame() {
  // When both characters use the same grid square, the player loses.
  if (player.x === ghost.x && player.y === ghost.y) {
    gameOver = true;
    message.textContent = "Oh no! The ghost got you. Try again!";
  // No dots left means the player wins.
  } else if (dotsLeft() === 0) {
    gameOver = true;
    message.textContent = "You won — every dot is gone!";
  }
  if (gameOver) clearInterval(timer);
}

function draw() {
  // First erase the old picture so we can paint the new one.
  pen.clearRect(0, 0, canvas.width, canvas.height);
  // Draw the walls and dots from the board.
  board.forEach((row, y) => row.forEach((tile, x) => {
    // Change a grid position (x, y) into a canvas position in pixels.
    const px = x * SIZE;
    const py = y * SIZE;
    if (tile === "#") {
      pen.fillStyle = "#253dba";
      pen.fillRect(px + 2, py + 2, SIZE - 4, SIZE - 4);
    }
    if (tile === ".") {
      pen.fillStyle = "#fff7cd";
      pen.beginPath(); pen.arc(px + SIZE / 2, py + SIZE / 2, 3, 0, Math.PI * 2); pen.fill();
    }
  }));
  // Pac-Man is a yellow circle with a triangle-shaped mouth cut out.
  const mouth = playerDirection.x < 0 ? Math.PI : playerDirection.y < 0 ? -Math.PI / 2 : playerDirection.y > 0 ? Math.PI / 2 : 0;
  pen.fillStyle = "#ffd92f";
  pen.beginPath();
  pen.moveTo(player.x * SIZE + SIZE / 2, player.y * SIZE + SIZE / 2);
  pen.arc(player.x * SIZE + SIZE / 2, player.y * SIZE + SIZE / 2, 13, mouth + .42, mouth + Math.PI * 2 - .42);
  pen.fill();
  drawGhost(); // The ghost is kept in its own function to make draw easier to read.
  // Update the numbers shown above the game board.
  scoreText.textContent = score;
  dotsText.textContent = dotsLeft();
}

function drawGhost() {
  // Find the middle of the ghost's grid square.
  const x = ghost.x * SIZE + SIZE / 2, y = ghost.y * SIZE + SIZE / 2;
  pen.fillStyle = "#ff5e91";
  pen.beginPath(); pen.arc(x, y - 3, 13, Math.PI, 0); pen.lineTo(x + 13, y + 13); pen.lineTo(x - 13, y + 13); pen.closePath(); pen.fill();
  pen.fillStyle = "white";
  [-5, 5].forEach(offset => { pen.beginPath(); pen.arc(x + offset, y - 3, 4, 0, Math.PI * 2); pen.fill(); });
  pen.fillStyle = "#111a45";
  [-5, 5].forEach(offset => { pen.beginPath(); pen.arc(x + offset, y - 3, 2, 0, Math.PI * 2); pen.fill(); });
}

window.addEventListener("keydown", event => {
  // Look up the pressed key in our directions list.
  const direction = directions[event.key];
  // Ignore keys that are not movement keys.
  if (!direction) return;
  // Do not let arrow keys scroll the web page while playing.
  event.preventDefault();
  movePlayer(direction);
});
// The button begins a brand-new game. newGame() also starts the first game.
restartButton.addEventListener("click", newGame);
newGame();
