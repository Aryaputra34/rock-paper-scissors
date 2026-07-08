console.log("Hello World!!")

let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    return Math.floor(Math.random() * 3)
}

const choiceArray = ["rock", "paper", "scissors"];

// console.log(getComputerChoice());
// console.log(choiceArray);


function getHumanChoice(){
    let userPrompt = prompt("Choose rock, paper, or scissor", "Rock");
    let userChoice = userPrompt.toLowerCase();
    let humanChoice = choiceArray.indexOf("rock");
    return humanChoice;
}

// console.log(getHumanChoice());

// rock = 0
// paper = 1
// scissors = 2

function playRound(humanChoice, computerChoice){
    switch (humanChoice) {
        case 0:
            switch (computerChoice){
                case 0:
                    console.log("DRAW!!, You both choose Rock");
                    break;
                case 1:
                    console.log("You Lose!, Paper beats Rock!");
                    computerScore++;
                    break;
                case 2:
                    console.log("You Win!, Rock beats Scissors!");
                    humanScore++;
                    break;
            }
            break;
        case 1:
            switch (computerChoice){
                case 0:
                    console.log("You Win!, Paper beats Rock!");
                    humanScore++;
                    break;
                case 1:
                    console.log("DRAW!!, You both choose Paper");
                    break;
                case 2:
                    console.log("You Lose!, Scissors beats Paper!");
                    computerScore++;
                    break;
            }
            break;
        case 2:
            switch (computerChoice){
                case 0:
                    console.log("You Lose!, Rock beats Scissors!");
                    computerScore++;
                    break;
                case 1:
                    console.log("You Win!, Scissors beats Paper!");
                    humanScore++;
                    break;
                case 2:
                    console.log("DRAW!! You both choose Scissors");
                    break;
            }
            break;
    }
}


function playGame(){
    while(true){

        if (humanScore == 5 || computerScore == 5){
            if(humanScore > computerScore){
                console.log("YOU WIN!!");
            }else {
                console.log("YOU LOSE, COMPUTER WIN!!");
            }
            break;
        }

        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        console.log(playRound(humanSelection, computerSelection));
        console.log(`Your score: ${humanScore}\nComputer score: ${computerScore}\n`)
    }

    console.log(`FINAL SCORE\nYour Score : ${humanScore}\nComputer Score : ${computerScore}`)
}
playGame();