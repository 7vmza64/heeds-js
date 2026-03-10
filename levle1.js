
// Pro Game: Random Number Guessing
let secretNum = Math.floor(Math.random() * 20) + 1; 
let myGuess = 12; // Jereb t-beddel had r-rqm hna!

console.log("--- Guessing Game 2.0 ---");
console.log("Guess dyalk houwa: " + myGuess);

if (myGuess === secretNum) {
    console.log("BRAVO! Jebtiha s-shiha, r-rqm houwa " + secretNum);
} else if (myGuess < secretNum) {
    console.log("Sgher mennou! R-rqm l-khfi kber men " + myGuess);
} else {
    console.log("Kber mennou! R-rqm l-khfi sgher men " + myGuess);
}
