let gameSeq = [];
let userSeq = [];

let colors = ["pink", "orange", "blue", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        console.log("game is started");
        levelUp();
    }
});

function gameFlash(btnElement) {
    if (!btnElement) {
        console.error("Invalid button passed to btnFlash");
        return;
    }

    btnElement.classList.add("flash");

    setTimeout(() => {
        btnElement.classList.remove("flash");
    }, 150);
}

function userFlash(btnElement) {
    if (!btnElement) {
        console.error("Invalid button passed to btnFlash");
        return;
    }

    btnElement.classList.add("userflash");

    setTimeout(() => {
        btnElement.classList.remove("userflash");
    }, 100);
}

function levelUp() {
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * colors.length);
    let randColor = colors[randIdx];

    let randbtn = document.querySelector(".btn." + randColor);

    gameSeq.push(randColor);
    console.log(gameSeq);

    // console.log(randColor, randbtn); //DEBUG

    gameFlash(randbtn);
}

function checkAns(idx){
    // console.log("curr level :", level);
    // let idx = level-1;

    if (userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML = `Game Over! Your Score was <b>${level}<b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    // console.log(this);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;
}