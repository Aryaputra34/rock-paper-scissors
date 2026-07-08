function getComputerChoice(){
    let computerChoiceInt = Math.floor(Math.random() * 3)
    switch (computerChoiceInt){
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2: 
            return "scissors";
    }
}

function getHumanChoice(){
    let userPrompt = prompt("Choose rock, paper, or scissor");
    let userChoice = userPrompt.toLowerCase();
    return userChoice;
}

function playRound(humanChoice, computerChoice, humanScore, computerScore){
    if(humanChoice === computerChoice){
        console.log(`DRAW!! You both pick ${humanChoice}`)
    } else if (
        humanChoice == "rock" && computerChoice == "scissors" ||
        humanChoice == "paper" && computerChoice == "rock" ||
        humanChoice == "scissors" && computerChoice == "paper"
    ){
        console.log(`You win, ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose, ${humanChoice} cannot beat ${computerChoice}`);
        computerScore++;
    }

    return [humanScore, computerScore];
}


function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    
    while(true){
        if (humanScore == 5 || computerScore == 5){
            if(humanScore > computerScore){
                console.log("YOU WIN!!");
            }else {
                console.log("YOU LOSE, COMPUTER WIN!!");
            }
            break;
        }

        [humanScore, computerScore] = playRound(getHumanChoice(), getComputerChoice(), humanScore, computerScore)
        console.log(`Your score: ${humanScore}\nComputer score: ${computerScore}\n`)
    }

    console.log(`FINAL SCORE\nYour Score : ${humanScore}\nComputer Score : ${computerScore}`)
}
playGame();