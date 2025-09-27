const dino = document.getElementById("dino");
const cactus = document.getElementById("obstacle");
let score = 0;
const sc= document.querySelector("#score")
function jump() {
  if (dino.classList != "jump") {
    dino.classList.add("jump");
    score++;
    sc.innerText=score;
    setTimeout(function () {
      dino.classList.remove("jump");
    }, 350);
  }
}

let isAlive = setInterval(function () {

  let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));

  let cactusLeft = parseInt(
    window.getComputedStyle(cactus).getPropertyValue("left")
  );

  // detect collision
  if (cactusLeft < 50 && cactusLeft > 0 && dinoTop >= 140) {
    // collision
    alert("Game Over!");
    score=0;
  }
}, 10);

document.addEventListener("keydown", function (event) {
  jump();
});