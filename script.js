
const homeScreen = document.querySelector(".home-screen");
const practiceScreen = document.querySelector(".practice-screen");
const topBar = document.querySelector(".top-bar");
const settingsScreen = document.querySelector(".settings-screen");

const startButton = document.querySelector(".start-button");
const exitButton = document.querySelector(".exit-button");
const settingsButton = document.querySelector(".settings-button");
const okayButton = document.querySelector(".okay-button");
const backButton = document.querySelector(".back-button");


const answerInput = document.querySelector(".answer-input");
const checkButton = document.querySelector(".check-button");
const feedback = document.querySelector(".feedback");

let correctAnswer;

startButton.addEventListener("click", function() {
    homeScreen.classList.add("hidden");
    topBar.classList.add("hidden");
    practiceScreen.classList.remove("hidden");

    newProblem();
});




exitButton.addEventListener("click", function() {
    practiceScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    topBar.classList.remove("hidden");
});


const problemDisplay = document.querySelector(".problem");

const signs = ["*", "/", "-", "+"];

const operation = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b
};

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomNumberWithDigits(maxDigits) {

    const digits = randomNumber(1, maxDigits);

    const min = digits === 1 ? 0 : 10 ** (digits - 1);
    const max = (10 ** digits) - 1;

    return randomNumber(min, max);
}

function generateProblem(sign, maxDigits) {

    let num1, num2, sol;

    if (sign === "/") {

        num2 = randomNumberWithDigits(maxDigits);

        sol = randomNumberWithDigits(maxDigits);

        num1 = num2 * sol;

    } else {

        num1 = randomNumberWithDigits(maxDigits);
        num2 = randomNumberWithDigits(maxDigits);

        sol = operation[sign](num1, num2);
    }

    return { num1, num2, sol };
}

function newProblem() {

    const maxDigits = Number(document.querySelector("#max-digits").value);
    const sign = signs[randomNumber(0, signs.length - 1)];

    const { num1, num2, sol } = generateProblem(sign, maxDigits);

    problemDisplay.textContent = `${num1} ${sign} ${num2}`;

    correctAnswer = sol;
    answerInput.value = "";
    feedback.textContent="";

}


function checkAnswer() {

    const userAnswer = Number(answerInput.value);

    if (answerInput.value === "") {
        feedback.textContent = "Enter an answer";
        return;
    }

    const isCorrect = correctAnswer < 0
        ? Math.abs(userAnswer) === Math.abs(correctAnswer)
        : userAnswer === correctAnswer;

    if (isCorrect) {

        const previousAnswer = correctAnswer;

        newProblem();

        if (previousAnswer < 0) {
            feedback.textContent = `Correct! The answer was ${previousAnswer} (negative).`;
        } else {
            feedback.textContent = "Correct!";
        }

    } else {
        feedback.textContent = "Incorrect. Try again.";
    }

}


checkButton.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkAnswer();
    }

});

settingsButton.addEventListener("click", function() {
    settingsScreen.classList.remove("hidden");
});

document.addEventListener("click", function(event) {

    const clickedInsideSettings = settingsScreen.contains(event.target);
    const clickedSettingsButton = settingsButton.contains(event.target);

    if (!clickedInsideSettings && !clickedSettingsButton) {
        settingsScreen.classList.add("hidden");
    }

});
okayButton.addEventListener("click", function() {
    settingsScreen.classList.add("hidden");
});