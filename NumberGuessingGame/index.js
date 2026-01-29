//A number guessing game
const min = 1;
const max = 10;
const answer = Math.floor(Math.random() * (max-min + 1));

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`Pick a number between ${min} and ${max}`);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }
    else if(guess < min || guess > max){
        window.alert("Please enter a number within range")
    }
    else{
        attempts++;
        if(guess < answer){
            window.alert("TOO LOW! Try again.");
        }
        else if(guess > answer){
            window.alert("TOO HIGH! Try again.");
        }
        else if(guess == answer){
            window.alert(`CORRECT! The correct answer was ${answer}. Took ${attempts} attempts.`);
            running = false;
        }
    }
}
