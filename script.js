const gameArea = document.getElementById("gameArea")
const basket = document.getElementById("basket")
const scoreDisplay = document.getElementById("score")
const livesDisplay = document.getElementById("lives")
const comboDisplay = document.getElementById("combo")
const timeDisplay = document.getElementById("time")
const highScoreDisplay = document.getElementById("highScore")
const difficultySelect = document.getElementById("difficulty")
let score = 0
let lives = 3
let combo = 0
let time = 0
const fruits = [
  {emoji:"🍎", score:10},
  {emoji:"🍊", score:8},
  {emoji:"🍐", score:12},
  {emoji:"🍇", score:15}
]
function createFruit(){
  let fruitData = fruits[Math.floor(Math.random()*fruits.length)]
  let fruit = document.createElement("div")
  fruit.classList.add("fruit")

  fruit.innerText = fruitData.emoji
  fruit.dataset.score = fruitData.score;

  fruit.style.left = Math.random()*670 + "px"
  fruit.style.top = "0px";

  gameArea.appendChild(fruit);

  let speed = difficultySelect.value === "Hard" ? 8 : 4

  let fall = setInterval(()=>{
    let top = parseInt(fruit.style.top)
    fruit.style.top = top + speed + "px";

    let basketRect = basket.getBoundingClientRect();
    let fruitRect = fruit.getBoundingClientRect();
    if(
      fruitRect.bottom >= basketRect.top &&
      fruitRect.left < basketRect.right &&
      fruitRect.right > basketRect.left
    ){
      let fruitScore = Number(fruit.dataset.score)
      score += fruitScore
      combo++;
      const fruitScores =Number(fruit.dataset.score);
      score +=fruitScores
      combo++;

      scoreDisplay.innerText = score;
      comboDisplay.innerText = combo;

      if(score > (localStorage.getItem("highScore") || 0)){
        localStorage.setItem("highScore", score)
      }
      highScoreDisplay.innerText = localStorage.getItem("highScore")

      fruit.remove()
      clearInterval(fall)
    }
     if(top > 480){
      lives--
      combo = 0;
      livesDisplay.innerText = lives
      comboDisplay.innerText = combo

      fruit.remove()
      clearInterval(fall)

      if(lives === 0){
        gameOver()
      }
    }
  },25)
}
document.addEventListener("mousemove",(e)=>{
  let rect = gameArea.getBoundingClientRect()
  let x = e.clientX - rect.left
  basket.style.left = x - 20 + "px"
})
setInterval(()=>{
  time++
  timeDisplay.innerText = time
},1000)
setInterval(createFruit,1200)
function gameOver(){
  document.getElementById("gameOver").classList.remove("hidden");
  document.getElementById("finalScore").innerText = score;
}

function restartGame(){
  location.reload()
}