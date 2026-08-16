// MINI PAC-MAN CODE TOUR
// 1. Load a level map.  2. The player presses a key.  3. Characters move.
// 4. Check for a win or loss.  5. Draw the newest version of the game.
//
// # = wall, . = dot, P = player, G = ghost, R = robot, S = slime.
// Every level uses the same-sized grid so it fits on the canvas.
const levels = [
  // Level 1 is a gentle introduction: just one ghost.
  [
    "##############",
    "#P....#......#",
    "#.##.#.####.#",
    "#....#....#.#",
    "####.####.#..#",
    "#......#..#.#",
    "#.####.#.##.#",
    "#.#..G.#....#",
    "#.#.######..##",
    "#............#",
    "##############",
  ],
  // Level 2 has a ghost and a robot.
  [
    "##############",
    "#P....#......#",
    "#.##.#.####.#",
    "#....#....#.#",
    "####.####.#..#",
    "#......#..#.#",
    "#.####.#.##.#",
    "#.#..G.#..R.#",
    "#.#.######..##",
    "#............#",
    "##############",
  ],
  // Level 3 has three monsters. Add more levels below this one!
  [
    "##############",
    "#P....#......#",
    "#.##.#.####.#",
    "#....#....#.#",
    "####.####.#..#",
    "#......#..#.#",
    "#.####.#.##.#",
    "#.#..G.#..R.#",
    "#S#.######..##",
    "#............#",
    "##############",
  ],
];

const canvas = document.querySelector("#game");
const pen = canvas.getContext("2d");
const scoreText = document.querySelector("#score");
const levelText = document.querySelector("#level");
const livesText = document.querySelector("#lives");
const dotsText = document.querySelector("#dots-left");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restart");
const SIZE = 36;
const directions = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

// Game memory: monsters is an array, so a level can have one or many enemies.
let board, player, monsters, playerStart, monsterStarts, score, lives, levelNumber, gameOver, playerDirection, timer;

function startGame() {
  score = 0;
  lives = 3;
  levelNumber = 0;
  loadLevel();
}

function loadLevel() {
  // Make a fresh, editable copy of the selected level map.
  board = levels[levelNumber].map(row => row.split(""));
  monsterStarts = [];
  gameOver = false;
  playerDirection = { x: 1, y: 0 };

  // Find character letters. P is the player; all the other character letters are monsters.
  board.forEach((row, y) => row.forEach((tile, x) => {
    if (tile === "P") {
      playerStart = { x, y, type: "P" };
      board[y][x] = " ";
    } else if (characters[tile]) {
      monsterStarts.push({ x, y, type: tile });
      board[y][x] = " ";
    }
  }));

  resetCharacters();
  message.textContent = "Level " + (levelNumber + 1) + ": pick a direction to start!";
  clearInterval(timer);
  timer = setInterval(moveMonsters, 440);
  draw();
}

// Bring all characters back to where the map says they start.
// We make copies so moving them does not change the saved starting spots.
function resetCharacters() {
  player = { ...playerStart };
  monsters = monsterStarts.map(monster => ({ ...monster }));
}

function isWall(x, y) { return !board[y] || board[y][x] === "#"; }
function dotsLeft() { return board.flat().filter(tile => tile === ".").length; }

function movePlayer(direction) {
  if (gameOver) return;
  playerDirection = direction;
  const nextX = player.x + direction.x;
  const nextY = player.y + direction.y;
  if (isWall(nextX, nextY)) return;

  player = { x: nextX, y: nextY, type: "P" };
  if (board[player.y][player.x] === ".") {
    board[player.y][player.x] = " ";
    score += 10;
  }
  message.textContent = "Keep munching!";
  checkGame();
  draw();
}

function moveMonsters() {
  if (gameOver) return;
  // Each monster chooses an open neighboring square at random.
  monsters.forEach(monster => {
    const choices = [directions.ArrowUp, directions.ArrowDown, directions.ArrowLeft, directions.ArrowRight]
      .filter(direction => !isWall(monster.x + direction.x, monster.y + direction.y));
    const direction = choices[Math.floor(Math.random() * choices.length)];
    monster.x += direction.x;
    monster.y += direction.y;
  });
  checkGame();
  draw();
}

function checkGame() {
  // some means "is there at least one monster on Pac-Man's square?"
  const caughtMonster = monsters.some(monster => monster.x === player.x && monster.y === player.y);
  if (caughtMonster) {
    lives--;
    if (lives === 0) {
      gameOver = true;
      message.textContent = "Oh no! You are out of lives. Try again!";
    } else {
      // A life was lost, but the dots and score are kept for the next try.
      gameOver = true;
      clearInterval(timer);
      message.textContent = "Oops! " + lives + " lives left. Get ready!";
      setTimeout(() => {
        resetCharacters();
        gameOver = false;
        message.textContent = "Go!";
        timer = setInterval(moveMonsters, 440);
        draw();
      }, 900);
    }
  } else if (dotsLeft() === 0) {
    // Pause this level while the next-level message is on screen.
    gameOver = true;
    clearInterval(timer);
    if (levelNumber < levels.length - 1) {
      levelNumber++;
      message.textContent = "Level complete! Get ready for level " + (levelNumber + 1) + ".";
      // Wait a moment so the player can read the message, then load the next level.
      setTimeout(loadLevel, 900);
    } else {
      gameOver = true;
      message.textContent = "You won — you completed every level!";
    }
  }
  if (gameOver) clearInterval(timer);
}

function draw() {
  pen.clearRect(0, 0, canvas.width, canvas.height);
  // Draw walls and dots from the map.
  board.forEach((row, y) => row.forEach((tile, x) => {
    const px = x * SIZE;
    const py = y * SIZE;
    if (tile === "#") {
      pen.fillStyle = "#253dba";
      pen.fillRect(px + 2, py + 2, SIZE - 4, SIZE - 4);
    }
    if (tile === ".") {
      pen.fillStyle = "#fff7cd";
      pen.beginPath();
      pen.arc(px + SIZE / 2, py + SIZE / 2, 3, 0, Math.PI * 2);
      pen.fill();
    }
  }));

  drawCharacter(pen, player, SIZE, playerDirection);
  monsters.forEach(monster => drawCharacter(pen, monster, SIZE, { x: 0, y: 0 }));
  scoreText.textContent = score;
  levelText.textContent = levelNumber + 1;
  livesText.textContent = lives;
  dotsText.textContent = dotsLeft();
}

window.addEventListener("keydown", event => {
  const direction = directions[event.key];
  if (!direction) return;
  event.preventDefault();
  movePlayer(direction);
});

restartButton.addEventListener("click", startGame);
startGame();
