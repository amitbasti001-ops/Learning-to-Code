let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#comp-score");

const getComputerChoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const randomNum = Math.floor(Math.random() * 3); // Math.floor() se dicimal digits hat jate hai.
    return choices[randomNum];
};
const drawGame = () => {
    console.log("tie");
    msg.innerText = "Game was tie. Play again!";
    msg.style.backgroundColor = " #081b31";

};
const updateScore = () => {
}
const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("You win!");
        msg.innerText = `You win!. your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        computerScorePara.innerText = compScore;
        console.log("You lose");
        msg.innerText = `You lost. ${computerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};
const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //Generate computer choice -> modular
    // Her ek kaam ke liye ek function banao;
    const computerChoice = getComputerChoice();
    console.log("computer choice = ", computerChoice);

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissors , paper
            userWin = computerChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock , scissors
            userWin = computerChoice === "rock" ? false : true; // false hai to false return kardo , true hai to true return kardo;
        } else {
            //rock , paper
            userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, computerChoice);
    }
};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
