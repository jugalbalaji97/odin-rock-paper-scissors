function getComputerChoice(){
    let choice = Math.random();
    if (choice <= (1/3)) return "rock";
    else if (choice <= (2/3)) return "paper";
    else return "scissors";
}

function playRound(playerChoice, computerChoice, div){
    let result = ""
    let returnValue = 0;

    console.log(playerChoice);

    if (playerChoice == computerChoice) {
        result = "Draw!";
        returnValue = 0;
    }
    switch(playerChoice){
        case "rock":
            if (computerChoice == "paper") {
                result = "You lose! Paper beats Rock";
                returnValue = 1;
            }
            else {
                result = "You win! Rock beats Scissors";
                returnValue = 2;
            }
            break;
        case "paper":
            if (computerChoice == "scissors") {
                result = "You lose! Scissors beats Paper";
                returnValue = 1;
            }
            else {
                result = "You win! Paper beats Rock";
                returnValue = 2;
            }
            break;
        case "scissors":
            if (computerChoice == "rock") {
                result = "You lose! Rock beats Scissors";
                returnValue = 1;
            }
            else {
                result = "You win! Scissors beats Paper";
                returnValue = 2;
            }
            break;
    }

    const resultText = document.createElement("p");
    resultText.textContent = result;
    roundsResultArea.appendChild(resultText);

    return returnValue;
}

let playerChoice, computerChoice;
let playerScore = 0;
let computerScore = 0;
let result;

const playerButtons = document.querySelector("#playerButtons");
const roundsResultArea = document.querySelector("#rounds");
const playerScoreDisplay = document.querySelector("#playerScore");
const computerScoreDisplay = document.querySelector("#computerScore");
const finalResult = document.querySelector("#finalResult");

playerButtons.addEventListener('click', (event) => {
    if (playerScore < 5 && computerScore < 5) {
        playerChoice = event.target.id;
        computerChoice = getComputerChoice();
        result = playRound(playerChoice, computerChoice);
        if (result) {
            (result == 1) ? computerScore++ : playerScore++;
        }

        playerScoreDisplay.textContent = playerScore;
        computerScoreDisplay.textContent = computerScore;

        if(playerScore == 5) finalResult.textContent = "Player wins!";
        else if(computerScore == 5) finalResult.textContent = "Compute wins!";
    }
})

// console.log(`Your score: ${playerScore}, Computer score: ${computerScore}`)






