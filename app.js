const squares = document.querySelectorAll(".square");
// const mole = document.querySelector(".mole");
// #은 id
const moleclasses = [".mole, .mole2, .mole3, .mole4"];
const score = document.querySelector("#score");
const timeLeft = document.querySelector("#time-left")
// 두개 글자가 합쳐져서 대문자

let timeId = null;
let hitPosition;
let result = 0;
let currentTime = 60;
function randomSquare() {
    squares.forEach((square) =>{
        square.classList.remove("mole");
    });

    let randomSquare = squares[Math.floor(Math.random()*9)];
    randomSquare.classList.add("mole");
    //  Math.floor : 소수점 없애는 
    hitPosition = randomSquare.id
}

squares.forEach((square) => {
    square.addEventListener("mousedown",() =>{
        if(square.id == hitPosition) {
            result ++;
            score.textContent = result;
            hitPosition = null;
            // null : 초기화
        }
    })
})

// forEach 설명
// 
// for(let i=0; i<data.length;i++) {
//     data[i]["나이"] > 50
// }

function moveMole() {
   timeId = setInterval(randomSquare,500);
}

moveMole();

function countDown() {
    currentTime--;
    timeLeft.textContent = currentTime;
    if(currentTime == 0) {
        clearInterval(countDownTimeId);
        clearInterval(timeId);
        alert("Game Over!! You Final score is" + result);
    }
}

let countDownTimeId = setInterval(countDown,1000);