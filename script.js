const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");
const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const comboDisplay = document.getElementById("combo");
const timeDisplay = document.getElementById("time");
const highScoreDisplay = document.getElementById("highScore");
const difficultySelect = document.getElementById("difficulty");
const levelDisplay = document.getElementById("level");

let score = 0;
let lives = 3;
let combo = 0;
let time = 0;
let fruitsCaught = 0;
let level = 1;

const fruits = [
  { emoji: "🍎", score: 10 },
  { emoji: "🍊", score: 8 },
  { emoji: "🍐", score: 12 },
  { emoji: "🍇", score: 15 },
  { emoji: "🍓", score: 2 },
  {emoji: "🍉", score: 5},
  {emoji: "🍍", score: 30},
  {emoji: "🥝", score: 3}
];

let fruitInterval; 
let timeInterval;
function createFruit() {
  let fruitData = fruits[Math.floor(Math.random() * fruits.length)];
  let fruit = document.createElement("div");
  fruit.classList.add("fruit");
  fruit.innerText = fruitData.emoji;
  fruit.dataset.score = fruitData.score;
  fruit.style.left = Math.random() * (gameArea.offsetWidth - 50) + "px";
  fruit.style.top = "0px";
  gameArea.appendChild(fruit);
  let speed = (difficultySelect.value === "Hard" ? 8 : 4) + level;
  let fall = setInterval(() => {
    let top = parseInt(fruit.style.top);
    fruit.style.top = top + speed + "px";
    let basketRect = basket.getBoundingClientRect();
    let fruitRect = fruit.getBoundingClientRect();
    // Fruit caught
    if (
      fruitRect.bottom >= basketRect.top &&
      fruitRect.left < basketRect.right &&
      fruitRect.right > basketRect.left
    ) {
      let fruitScore = Number(fruit.dataset.score);
      score += fruitScore;
      combo++;
      fruitsCaught++;

      // Level progression
      if (fruitsCaught % 10 === 0) {
        level++;
        levelDisplay.innerText = "Level " + (level - 1) + " completed!";
        setTimeout(() => {
          levelDisplay.innerText = "Level " + level;
        }, 1500);
      }

      scoreDisplay.innerText = score;
      comboDisplay.innerText = combo;

      if (score > (localStorage.getItem("highScore") || 0)) {
        localStorage.setItem("highScore", score);
      }
      highScoreDisplay.innerText = localStorage.getItem("highScore");

      fruit.remove();
      clearInterval(fall);
    }

    // Fruit missed
    if (top + fruit.offsetHeight >= gameArea.offsetHeight - 10) {
      lives = Math.max(0, lives - 1);
      combo = 0;
      livesDisplay.innerText = lives;
      comboDisplay.innerText = combo;

      fruit.remove();
      clearInterval(fall);

      if (lives === 0) gameOver();
    }
  }, 25);
}

// Basket movement
document.addEventListener("mousemove", (e) => {
  let rect = gameArea.getBoundingClientRect();
  let x = e.clientX - rect.left;
  x = Math.max(0, Math.min(x, gameArea.offsetWidth - basket.offsetWidth));
  basket.style.left = x + "px";
});

// Start Game function
function startGame() {
  // Hide start screen
  document.getElementById("startScreen").style.display = "none";
  // Show game area and navbar
  document.getElementById("gameArea").style.display = "block";
  document.querySelector(".navbar").style.display = "flex";

  // Start fruit creation
  fruitInterval = setInterval(createFruit, 1200);

  // Start timer
  timeInterval = setInterval(() => {
    time++;
    timeDisplay.innerText = time;
  }, 1000);
}

// Game Over
function gameOver() {
  clearInterval(fruitInterval);
  clearInterval(timeInterval);
  document.getElementById("gameOver").style.display = "block";
  document.getElementById("finalScore").innerText = score;
}

// Restart
function restartGame() {
  location.reload();
}