console.log("Hello World");

let humanScore = 0;
let computerScore = 0;
function getComputerChoice(){
    let randomNumber = Math.floor(Math.random() * 3);
    if(randomNumber === 0) return "rock";
    else if(randomNumber === 1) return "paper";
    else return "scissor";
}

function getHumanChoice(){
    let val = prompt("Rock, paper or scissor");
    return val.toLowerCase();
}

function playRound(humanChoice, computerChoice){
    if(humanChoice === "rock"){
        if(computerChoice === "rock") console.log("draw");
        else if(computerChoice === "paper") {
            console.log("You lose! Paper beats Rock");
            computerScore++;
        }
        else if(computerChoice === "scissor") {
            console.log("You win! Rock beats Scissor");
            humanScore++;
        }
    }
    else if(humanChoice === "paper"){
        if(computerChoice === "paper") console.log("draw");
        else if(computerChoice === "scissor") {
            console.log("You lose! Scissor beats Paper");
            computerScore++;
        }
        else if(computerChoice === "rock") {
            console.log("You win! Paper beats Rock");
            humanScore++;
        }
    }
    else if(humanChoice === "scissor"){
        if(computerChoice === "scissor") console.log("draw");
        else if(computerChoice === "rock") {
            console.log("You lose! Rock beats Scissor");
            computerScore++;
        }
        else if(computerChoice === "paper") {
            console.log("You win! Scissor beats Paper");
            humanScore++;
        }
    }
}

function playGame(){
    let round;
    for(round = 0; round < 5; round++){
        playRound(getHumanChoice(), getComputerChoice());
    }
    if(humanScore >= 3) console.log("You win!");
    else console.log("Computer wins!");
}
playGame();