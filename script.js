// Game variables
let humanScore = 0;
let computerScore = 0;
let gameOver = false;

// Get DOM elements
const humanScoreEl = document.getElementById('human-score');
const computerScoreEl = document.getElementById('computer-score');
const humanChoiceEl = document.getElementById('human-choice');
const computerChoiceEl = document.getElementById('computer-choice');
const roundResultEl = document.getElementById('round-result');
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const resetBtn = document.getElementById('reset-btn');

// Get computer choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Play a round of the game
function playRound(playerSelection) {
    if (gameOver) return;

    const computerSelection = getComputerChoice();
    humanChoiceEl.textContent = playerSelection;
    computerChoiceEl.textContent = computerSelection;

    let resultMessage = '';

    if (playerSelection === computerSelection) {
        resultMessage = "It's a tie!";
    } else if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === 'paper' && computerSelection === 'rock') ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        humanScore++;
        resultMessage = `You win! ${playerSelection} beats ${computerSelection}`;
    } else {
        computerScore++;
        resultMessage = `You lose! ${computerSelection} beats ${playerSelection}`;
    }

    // Update score display
    humanScoreEl.textContent = humanScore;
    computerScoreEl.textContent = computerScore;
    roundResultEl.textContent = resultMessage;

    // Check if game is over
    if (humanScore >= 5 || computerScore >= 5) {
        gameOver = true;
        if (humanScore > computerScore) {
            roundResultEl.textContent = `Congratulations! You won the game ${humanScore}-${computerScore}!`;
        } else {
            roundResultEl.textContent = `Sorry! You lost the game ${computerScore}-${humanScore}.`;
        }
        // Disable choice buttons
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    }
}

// Event listeners for choice buttons
rockBtn.addEventListener('click', () => playRound('rock'));
paperBtn.addEventListener('click', () => playRound('paper'));
scissorsBtn.addEventListener('click', () => playRound('scissors'));

// Event listener for reset button
resetBtn.addEventListener('click', () => {
    humanScore = 0;
    computerScore = 0;
    gameOver = false;
    humanScoreEl.textContent = humanScore;
    computerScoreEl.textContent = computerScore;
    humanChoiceEl.textContent = '';
    computerChoiceEl.textContent = '';
    roundResultEl.textContent = '';
    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorsBtn.disabled = false;
});