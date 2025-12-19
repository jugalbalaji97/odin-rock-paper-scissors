function getComputerChoice(){
    let choice = Math.random();
    if (choice <= (1/3)) return "rock";
    else if (choice <= (2/3)) return "paper";
    else return "scissors";
}

function getHumanChoice(){
    return prompt("Enter Rock / Paper / Scissors:", "").toLowerCase();
}

function playRound(humanChoice, computerChoice){
    if (humanChoice == computerChoice) {
        console.log("Draw!");
        return 0;
    }
    switch(humanChoice){
        case "rock":
            if (computerChoice == "paper") {
                console.log("You lose! Paper beats Rock");
                return 1;
            }
            else {
                console.log("You win! Rock beats Scissors");
                return 2;
            }
        case "paper":
            if (computerChoice == "scissors") {
                console.log("You lose! Scissors beats Paper");
                return 1;
            }
            else {
                console.log("You win! Paper beats Rock");
                return 2;
            }
        case "scissors":
            if (computerChoice == "rock") {
                console.log("You lose! Rock beats Scissors");
                return 1;
            }
            else {
                console.log("You win! Scissors beats Paper");
                return 2;
            }
    }
}

function playGame(){
    let humanChoice, computerChoice;
    let humanScore = 0;
    let computerScore = 0;
    let result;

    for (let i=0; i < 5; i++){
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();

        result = playRound(humanChoice, computerChoice);
        if (result){
            (result == 1) ? computerScore++ : humanScore++;
        }
    }

    console.log(`Your score: ${humanScore}, Computer score: ${computerScore}`)
}

playGame();
    





