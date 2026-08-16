// Mini Pac-Man: the board is a grid. Each letter below is one square.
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

const canvas = document.querySelector("#game");
const pen = canvas.getContext("2d");
const scoreText = document.querySelector("#score");
const dotsText = document.querySelector("#dots-left");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restart");
const SIZE = 36;
const directions = {
  ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
};

let board, player, ghost, score, gameOver, playerDirection, timer;

function newGame() {
  board = map.map(row => row.split(""));
  score = 0;
  gameOver = false;
  playerDirection = { x: 1, y: 0 };
  board.forEach((row, y) => row.forEach((tile, x) => {
    if (tile === "P") { player = { x, y }; board[y][x] = " "; }
    if (tile === "G") { ghost = { x, y }; board[y][x] = " "; }
  }));
  message.textContent = "Ready? Pick a direction to start!";
  clearInterval(timer);
  timer = setInterval(moveGhost, 440);
  draw();
}

function isWall(x, y) { return !board[y] || board[y][x] === "#"; }
function dotsLeft() { return board.flat().filter(tile => tile === ".").length; }

function movePlayer(direction) {
  if (gameOver) return;
  playerDirection = direction;
  const nextX = player.x + direction.x;
  const nextY = player.y + direction.y;
  if (isWall(nextX, nextY)) return;
  player = { x: nextX, y: nextY };
  if (board[player.y][player.x] === ".") {
    board[player.y][player.x] = " ";
    score += 10;
  }
  message.textContent = "Keep munching!";
  checkGame();
  draw();
}

function moveGhost() {
  if (gameOver) return;
  // Try every open neighboring square, then choose one at random.
  const choices = Object.values(directions).filter((dir, index, array) =>
    array.findIndex(other => other.x === dir.x && other.y === dir.y) === index &&
    !isWall(ghost.x + dir.x, ghost.y + dir.y)
  );
  const direction = choices[Math.floor(Math.random() * choices.length)];
  ghost.x += direction.x;
  ghost.y += direction.y;
  checkGame();
  draw();
}

function checkGame() {
  if (player.x === ghost.x && player.y === ghost.y) {
    gameOver = true;
    message.textContent = "Oh no! The ghost got you. Try again!";
  } else if (dotsLeft() === 0) {
    gameOver = true;
    message.textContent = "You won — every dot is gone!";
  }
  if (gameOver) clearInterval(timer);
}

function draw() {
  pen.clearRect(0, 0, canvas.width, canvas.height);
  board.forEach((row, y) => row.forEach((tile, x) => {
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
  drawGhost();
  scoreText.textContent = score;
  dotsText.textContent = dotsLeft();
}

function drawGhost() {
  const x = ghost.x * SIZE + SIZE / 2, y = ghost.y * SIZE + SIZE / 2;
  pen.fillStyle = "#ff5e91";
  pen.beginPath(); pen.arc(x, y - 3, 13, Math.PI, 0); pen.lineTo(x + 13, y + 13); pen.lineTo(x - 13, y + 13); pen.closePath(); pen.fill();
  pen.fillStyle = "white";
  [-5, 5].forEach(offset => { pen.beginPath(); pen.arc(x + offset, y - 3, 4, 0, Math.PI * 2); pen.fill(); });
  pen.fillStyle = "#111a45";
  [-5, 5].forEach(offset => { pen.beginPath(); pen.arc(x + offset, y - 3, 2, 0, Math.PI * 2); pen.fill(); });
}

window.addEventListener("keydown", event => {
  const direction = directions[event.key];
  if (!direction) return;
  event.preventDefault();
  movePlayer(direction);
});
restartButton.addEventListener("click", newGame);
newGame();
