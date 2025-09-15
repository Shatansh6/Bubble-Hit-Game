let hitBox = document.querySelector("#hit");
let scoreBox = document.querySelector("#score");
let timerBox = document.querySelector("#time");
let start = document.querySelector(".start");
let time = 15; // start with 60 seconds

function makeBubble() {
  let circle = "";
  for (let i = 1; i < 85; i++) {
    let num = Math.floor(Math.random() * 10);
    circle += `<div class="bubble">${num}</div>`;
  }
  document.querySelector(".pbottom").innerHTML = circle;

  // reattach event listeners every time new bubbles are created
  let bubbles = document.querySelectorAll(".bubble");
  bubbles.forEach((bubble) => {
    bubble.addEventListener("click", function () {
      if (hitBox.innerText === this.innerText) {
        scoreBox.innerText = parseInt(scoreBox.innerText) + 1;
        generateHit();
        makeBubble();
      }
    });
  });
}

function generateHit() {
  hitBox.innerText = Math.floor(Math.random() * 10);
}

// countdown timer
function startTimer() {
  let timer = setInterval(() => {
    if (time > 0) {
      time--;
      timerBox.innerText = time;
    } else {
      clearInterval(timer);
      document.querySelector(".pbottom").innerHTML = `
  <h2 class="over">Game Over!!</h2>
  <h1 class="score">Your Score Is '${scoreBox.innerText}'</h1>
  <button id="restartbtn">Restart</button>
`;
      document
        .querySelector("#restartbtn")
        .addEventListener("click", restartGame);
    }
  }, 1000);
}
function restartGame() {
  scoreBox.innerText = 0;
  time = 15;
  timerBox.innerText = time;
  startgame();
  start.style.display = "block";
}
function startgame() {
  
  generateHit();
  makeBubble();
  start.addEventListener("click", () => {
    startTimer();
    start.style.display = "none";
  });
}
startgame();
makeBubble();
