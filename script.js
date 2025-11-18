import Input from "./Input.js";
import Button from "./Button.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

const input = new Input(canvas);

let currentScene = "menu";
let currentLevel = 1;
let unlockedLevels = 1;

const groundY = 400;

const player = { x: 100, y: 300, w: 40, h: 40, vel: 0, onGround: false };
const gravity = 0.6;
const jump = -12;

let obstacles = [];
let levelLength = 2500;

const startButton = new Button(input, {text: "Start Game", x: 300, y: 250, width: 200, height: 50});

const levelButtons = [
  new Button(input, {text: "Level 1", x: 300, y: 170, width: 200, height: 50}),
  new Button(input, {text: "Level 2", x: 300, y: 250, width: 200, height: 50}),
  new Button(input, {text: "Level 3", x: 300, y: 330, width: 200, height: 50})
];

function loadLevel(level) {
  if (level === 1) {
    obstacles = [
      {x: 500, y: groundY - 40, w: 40, h: 40},
      {x: 900, y: groundY - 60, w: 40, h: 60},
      {x: 1100, y: groundY - 40, w: 40, h: 40}
];
}
  if (level === 2) {
    obstacles = [
      {x: 300, y: groundY - 100, w: 40, h: 50},
      {x: 700, y: groundY - 40, w: 45, h: 40},
      {x: 1200, y: groundY - 40, w: 40, h: 40},
      {x: 1900, y: groundY - 120, w: 50, h: 70},
      {x: 2050, y: groundY - 40, w: 40, h: 50}
];
}
  if (level === 3) {
    obstacles = [
      {x: 400, y: groundY - 50, w: 40, h: 50},
      {x: 550, y: groundY - 50, w: 40, h: 50},
      {x: 750, y: groundY - 50, w: 40, h: 50},
      {x: 900, y: groundY - 50, w: 20, h: 50},
      {x: 1050, y: groundY - 50, w: 20, h: 50},
      {x: 1200, y: groundY - 50, w: 20, h: 50},
];
}
}
function resetLevel() {
  player.x = 100;
  player.y = 300;
  player.vel = 0;
  loadLevel(currentLevel);
}

function drawMenu() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "60px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GEOMETRY DASH", 390, 150);
  startButton.draw(ctx);
}

function updateMenu() {
  if (startButton.clicked()) currentScene = "levelselect";
}

function drawLevelSelect() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "50px Arial";
  ctx.textAlign = "center";
  ctx.fillText("choose level", 390, 120);

  for (let i = 0; i < 3; i++) {
    if (i + 1 <= unlockedLevels) {
      levelButtons[i].draw(ctx);
    } else {
      ctx.globalAlpha = 0.3;
      levelButtons[i].draw(ctx);
      ctx.globalAlpha = 1;
}
}
}

function updateLevelSelect() {
  for (let i = 0; i < 3; i++) {
    if (i + 1 <= unlockedLevels && levelButtons[i].clicked()) {
      currentLevel = i + 1;
      resetLevel();
      currentScene = "game";
}
}
}

function updateGame() {
  player.x += 4;
  player.vel += gravity;
  player.y += player.vel;

  if (player.y + player.h > groundY) {
    player.y = groundY - player.h;
    player.vel = 0;
    player.onGround = true;
} else {
    player.onGround = false;
}

  if ((input.getKeyDown(" ") || input.getKeyDown("W") || input.getMouseButtonDown("MOUSEBUTTON0")) && player.onGround) {
    player.vel = jump;
}

  for (const o of obstacles) {
    if (
      player.x < o.x + o.w &&
      player.x + player.w > o.x &&
      player.y < o.y + o.h &&
      player.y + player.h > o.y
) {
      resetLevel();
}
}

  if (player.x > levelLength) {
    if (currentLevel < 3) unlockedLevels++;
    currentScene = "levelselect";
}
}
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cam = player.x - 100;

  ctx.fillStyle = "black";
  ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
  ctx.fillStyle = "blue";
  ctx.fillRect(player.x - cam, player.y, player.w, player.h);
  ctx.fillStyle = "black";

  for (const o of obstacles) {
    const x = o.x - cam;
    const y = o.y;
    const w = o.w;
    const h = o.h;

    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
}
}

function update() {
  if (currentScene === "menu") updateMenu();
  else if (currentScene === "levelselect") updateLevelSelect();
  else if (currentScene === "game") updateGame();
}
function draw() {
  if (currentScene === "menu") drawMenu();
  else if (currentScene === "levelselect") drawLevelSelect();
  else if (currentScene === "game") drawGame();
}
function gameLoop() {
  input.update();
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
resetLevel();
gameLoop();
