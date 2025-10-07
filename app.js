let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const message = document.querySelector('#message');

const userScorePara = document.querySelector('#user-score');
const computerScorePara = document.querySelector('#computer-score');

const genComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

   const drawGame = () => {
        message.innerText = "It's a draw! Play again.";
        message.style.backgroundColor = "brown";
   }

   const showWinner= (userWin,userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        message.innerText = `You win! Your ${userChoice} beats ${compChoice}.`;
        message.style.backgroundColor = "green";
    }else{
        computerScore++;
        computerScorePara.innerText = computerScore;
        message.innerText = `You lose!  ${compChoice} beats  your ${userChoice}.`;
        message.style.backgroundColor = "red";
    }
};

const playGame=(userChoice) => {
    console.log("User choice:", userChoice);
    const compChoice = genComputerChoice();
    console.log("Computer choice:", compChoice);

    if(userChoice === compChoice) {
        drawGame();
    }else{
        let  userWin = true;
        if(userChoice === 'rock'){
            userWin = compChoice === 'paper' ? false : true;
        }else if(userChoice === 'paper'){
            userWin = compChoice === 'scissors' ? false : true;
        }else{
            userWin = compChoice === 'rock' ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
        }
            

    };

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        playGame(userChoice);


    });
});