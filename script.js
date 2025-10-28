

const startbtn = document.getElementById("startbtn");
const resetBtn = document.querySelector(".resetgame");
const gamescreen = document.querySelector(".gamescreen");
const scorelimit = 10;

let players = [];


function startgame() {
    players = [];
    const p1 = document.getElementById("p1").value.trim();
    const p2 = document.getElementById("p2").value.trim();
    const p3 = document.getElementById("p3").value.trim();

    if (p1 === "" || p2 === "") {
        alert("At least player 1 and Player 2 must be filled!");
        return;
    }

    players.push(p1, p2);
    if (p3 !== "") {
        players.push(p3);
    }
    document.querySelector(".welcomescreen").style.display = "none";
    document.querySelector(".gamescreen").style.display = "block";


    gamescreen.innerHTML = "";

    players.forEach(player => {
        const playersdiv = document.createElement("div");
        playersdiv.classList.add("playersdiv")


        const namespan = document.createElement("span");
        namespan.classList.add("namespan");
        namespan.textContent = player;


        const scorespan = document.createElement("span");
        scorespan.classList.add("scorespan");
        scorespan.textContent = "0";


        const incbtn = document.createElement("button");
        incbtn.classList.add("incbtn");
        incbtn.textContent = "tap";

        playersdiv.appendChild(namespan);
        playersdiv.appendChild(scorespan);
        playersdiv.appendChild(incbtn);

        gamescreen.appendChild(playersdiv);

        incbtn.addEventListener('click', () => {
            let currentscore = parseInt(scorespan.textContent);
            scorespan.textContent = currentscore + 1;

            if (currentscore + 1 >= scorelimit) {
                showWinner(namespan.textContent);
            }
        })
    })


}
function showWinner(player) {
    document.querySelector(".gamescreen").style.display = "none";
    document.querySelector(".winningscreen").style.display = "block";
    document.querySelector(".winningscreen h1").textContent = player + " is the winner boooyah";


}
startbtn.addEventListener("click", startgame);

resetBtn.addEventListener("click", () => {
    gamescreen.style.display = "none";   
    document.querySelector(".welcomescreen").style.display = ""; 
    document.querySelector(".winningscreen").style.display = "none"; 
    gamescreen.innerHTML = "";         


    document.getElementById("p1").value = "";
    document.getElementById("p2").value = "";
    document.getElementById("p3").value = "";

    players = [];
});






