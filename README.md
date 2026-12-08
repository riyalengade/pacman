# Mini Pac-Man

A beginner-friendly Pac-Man-style game made with plain HTML, CSS, and JavaScript. This tutorial is intended for curriculum for Girls Who Code Columbus.

Open `index.html` in a browser and use the arrow keys to play.

There are three levels. Level 1 has one ghost, and later levels add more monsters.
Students can change character names, colors, and shapes in `character.js`.

🎮 Building Pac-Man: A Student Coding Guide
Welcome, future game developers! In this guide, you will learn how classic grid-based arcade games like Pac-Man work behind the scenes. By the end, you'll understand how to build a grid map, move Pac-Man around using key presses, collect dots for points, and add ghost enemies.
🧭 Lesson 1: The Three Layers of a Web Game
Every web-based game uses three core tools working together:
Language
What it does
Real-World Metaphor
 
HTML
Creates the structure (canvas/screen)
The physical frame
CSS
Style and layout (colors, sizes, wall borders)
The paint and decorations
JavaScript
The game engine (movement, scores, collision logic)
The brain and mechanics

🧱 Lesson 2: The Game Board (Grid System)
Instead of using free-form coordinates, classic 80s arcade games use a grid system (like a checkerboard).
In JavaScript, we represent the map as an array of numbers:
0 = Empty Space (Dot path)
1 = Wall
2 = Ghost House / Door
3 = Power Pellet
// A simple 5x5 sample grid map
const map = [
  1, 1, 1, 1, 1,
  1, 0, 0, 0, 1,
  1, 0, 1, 0, 1,
  1, 0, 0, 0, 1,
  1, 1, 1, 1, 1
];


How to turn numbers into visual blocks
We loop over the map array and create HTML <div> elements inside our game container.
const grid = document.querySelector('.grid');

function createBoard() {
  for (let i = 0; i < map.length; i++) {
    const square = document.createElement('div');
    grid.appendChild(square);
    
    // Apply CSS classes based on the number value
    if (map[i] === 1) {
      square.classList.add('wall');
    } else if (map[i] === 0) {
      square.classList.add('pac-dot');
    }
  }
}
createBoard();











🟡 Lesson 3: Moving Pac-Man
Pac-Man's location is stored as an index number corresponding to his current square in the grid.
let pacmanCurrentIndex = 12; // Starting square index
const squares = document.querySelectorAll('.grid div');

// Draw Pac-Man in his starting position
squares[pacmanCurrentIndex].classList.add('pac-man');

Listening for Arrow Keys
We listen for user keyboard input (keydown events) and calculate the new position:
function movePacman(e) {
  // Remove Pac-Man from current square
  squares[pacmanCurrentIndex].classList.remove('pac-man');

  switch(e.key) {
    case 'ArrowLeft':
      // Move left if not hitting a wall
      if (pacmanCurrentIndex % width !== 0 && 
         !squares[pacmanCurrentIndex - 1].classList.contains('wall')) {
        pacmanCurrentIndex -= 1;
      }
      break;
    case 'ArrowRight':
      if (pacmanCurrentIndex % width < width - 1 && 
         !squares[pacmanCurrentIndex + 1].classList.contains('wall')) {
        pacmanCurrentIndex += 1;
      }
      break;
    case 'ArrowUp':
      if (pacmanCurrentIndex - width >= 0 && 
         !squares[pacmanCurrentIndex - width].classList.contains('wall')) {
        pacmanCurrentIndex -= width;
      }
      break;
    case 'ArrowDown':
      if (pacmanCurrentIndex + width < width * width && 
         !squares[pacmanCurrentIndex + width].classList.contains('wall')) {
        pacmanCurrentIndex += width;
      }
      break;
  }

  // Redraw Pac-Man at new position
  squares[pacmanCurrentIndex].classList.add('pac-man');
  
  // Check if Pac-Man ate a dot
  pacDotEaten();
}

document.addEventListener('keydown', movePacman);
















🍒 Lesson 4: Scoring Points (Collisions)
When Pac-Man enters a square containing a pac-dot, we remove the dot and increase the score display.
let score = 0;
const scoreDisplay = document.getElementById('score');

function pacDotEaten() {
  if (squares[pacmanCurrentIndex].classList.contains('pac-dot')) {
    score += 10;
    scoreDisplay.innerHTML = score;
    squares[pacmanCurrentIndex].classList.remove('pac-dot');
  }
}














👻 Lesson 5: Ghost AI (Enemy Logic)
Ghosts are constructed as JavaScript classes or objects with properties like speed, color, and position.
class Ghost {
  constructor(className, startIndex, speed) {
    this.className = className;
    this.startIndex = startIndex;
    this.currentIndex = startIndex;
    this.speed = speed;
    this.timerId = NaN;
  }
}

const ghosts = [
  new Ghost('blinky', 348, 250),
  new Ghost('pinky', 376, 400)
];





Simple Enemy Movement
Using setInterval, ghosts pick a random direction every tick cycle, moving automatically unless blocked by a wall.
function moveGhost(ghost) {
  const directions = [-1, +1, -width, +width];
  let direction = directions[Math.floor(Math.random() * directions.length)];

  ghost.timerId = setInterval(function() {
    // Check if next step is valid (no wall, no ghost)
    if (!squares[ghost.currentIndex + direction].classList.contains('wall')) {
      squares[ghost.currentIndex].classList.remove(ghost.className, 'ghost');
      ghost.currentIndex += direction;
      squares[ghost.currentIndex].classList.add(ghost.className, 'ghost');
    } else {
      // Pick a new random direction if blocked
      direction = directions[Math.floor(Math.random() * directions.length)];
    }

    // Check for Game Over collision
    checkForGameOver(ghost);
  }, ghost.speed);
}




🎯 Challenges & Customization Ideas
Encourage students to modify the game code with these mini-projects:
Custom Map Design: Modify the map array to design unique mazes or custom obstacles.
Speed Run: Increase ghost speed as the score increases (ghost.speed -= 10).
Power Up / Scared Ghosts: Implement Power Pellets that make ghosts change color (blue) and become edible for 10 seconds.
Sound Effects: Add audio triggers when eating dots or losing a life using new Audio('sound.mp3').play().

