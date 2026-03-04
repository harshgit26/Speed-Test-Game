let seconds = document.getElementById("time");
let clicks = document.getElementById("clicks");
let restartBtn = document.querySelector("#restart");
let yourScore = document.querySelector("#yourScore");
let currentScore = document.querySelector("#score");
let clickMe = document.querySelector(".btn-grad");

let timer;
let counter;
let interval;

function startGame() {

    timer = 10;
    counter = 0;

    seconds.textContent = timer;
    clicks.textContent = counter;

    restartBtn.style.display = "none";
    yourScore.style.display = "none";

    interval = setInterval(() => {
        timer--;
        seconds.textContent = timer;

        if (timer === 0) {
            clearInterval(interval);

            restartBtn.style.display = "block";
            yourScore.style.display = "block";
            currentScore.textContent = counter;
        }
    }, 1000);
}

clickMe.addEventListener("click", () => {
    if (timer > 0) {
        counter++;
        clicks.textContent = counter;
    }
});

restartBtn.addEventListener("click", () => {
    startGame();
});

startGame();