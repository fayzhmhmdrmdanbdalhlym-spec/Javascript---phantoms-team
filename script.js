// Num Guess Games
let secretNumber = Math.floor(Math.random() * 100) + 1;
let guess;
let attempts = 0;

while (guess !== secretNumber) {
    guess = Number(prompt("Guess a number from 1 to 100:"));
    attempts++;

    if (guess > secretNumber)
        console.log("Too high! Try again.");
    else if (guess < secretNumber)
        console.log("Too low! Try again.");
    else
        console.log("Correct! You won in " + attempts + " attempts.");
}