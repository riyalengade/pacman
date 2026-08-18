// CHARACTER CUSTOMIZATION FILE
// Students can change the names, colors, and shapes here without changing the game rules.
// P is the player. G, R, and S are different kinds of monsters.
const characters = {
  // To make the player a different creature, change shape to "frog", "cat", or "circle".
  // Students can also give their creature a new name and color.
  P: { name: "Pac-Man", color: "#ffd92f", shape: "pacman" },
  G: { name: "Ghost", color: "#ff5e91", shape: "ghost" },
  R: { name: "Robot", color: "#79e5ff", shape: "robot" },
  S: { name: "Slime", color: "#8de55b", shape: "slime" },
};

// This function draws one character. It is shared by the player and every monster.
function drawCharacter(pen, character, size, direction) {
  const middleX = character.x * size + size / 2;
  const middleY = character.y * size + size / 2;
  const design = characters[character.type];
  pen.fillStyle = design.color;

  // Pac-Man is a circle with a mouth that points in the moving direction.
  if (design.shape === "pacman") {
    const mouth = direction.x < 0 ? Math.PI : direction.y < 0 ? -Math.PI / 2 : direction.y > 0 ? Math.PI / 2 : 0;
    pen.beginPath();
    pen.moveTo(middleX, middleY);
    pen.arc(middleX, middleY, 13, mouth + 0.42, mouth + Math.PI * 2 - 0.42);
    pen.fill();
    return;
  }

  // Draw the body. The small details make each creature type look different.
  if (design.shape === "robot") {
    pen.fillRect(middleX - 12, middleY - 11, 24, 24);
    pen.fillRect(middleX - 3, middleY - 17, 6, 6); // antenna
  } else if (design.shape === "slime") {
    pen.beginPath();
    pen.arc(middleX, middleY, 13, Math.PI, 0);
    pen.lineTo(middleX + 13, middleY + 13);
    pen.lineTo(middleX - 13, middleY + 13);
    pen.closePath();
    pen.fill();
  } else if (design.shape === "cat") {
    // A round face with two triangle ears.
    pen.beginPath();
    pen.arc(middleX, middleY + 2, 12, 0, Math.PI * 2);
    pen.fill();
    pen.beginPath();
    pen.moveTo(middleX - 11, middleY - 6);
    pen.lineTo(middleX - 10, middleY - 17);
    pen.lineTo(middleX - 2, middleY - 9);
    pen.moveTo(middleX + 11, middleY - 6);
    pen.lineTo(middleX + 10, middleY - 17);
    pen.lineTo(middleX + 2, middleY - 9);
    pen.fill();
  } else if (design.shape === "frog") {
    // A round body with two bumpy eyes at the top.
    pen.beginPath();
    pen.arc(middleX, middleY + 3, 12, 0, Math.PI * 2);
    pen.fill();
    [-7, 7].forEach(offset => {
      pen.beginPath();
      pen.arc(middleX + offset, middleY - 7, 6, 0, Math.PI * 2);
      pen.fill();
    });
  } else if (design.shape === "circle") {
    // This is a simple round creature with eyes.
    pen.beginPath();
    pen.arc(middleX, middleY, 13, 0, Math.PI * 2);
    pen.fill();
  } else {
    // Default monster body: a ghost shape.
    pen.beginPath();
    pen.arc(middleX, middleY - 3, 13, Math.PI, 0);
    pen.lineTo(middleX + 13, middleY + 13);
    pen.lineTo(middleX - 13, middleY + 13);
    pen.closePath();
    pen.fill();
  }

  // Add two eyes to all monsters so they are easy to recognize.
  pen.fillStyle = "white";
  [-5, 5].forEach(offset => {
    pen.beginPath();
    pen.arc(middleX + offset, middleY - 3, 4, 0, Math.PI * 2);
    pen.fill();
  });
  pen.fillStyle = "#111a45";
  [-5, 5].forEach(offset => {
    pen.beginPath();
    pen.arc(middleX + offset, middleY - 3, 2, 0, Math.PI * 2);
    pen.fill();
  });
}
