const choices = ["Rock", "Paper", "Scissors"];
const player = Math.floor(Math.random() * 3);
const computer= Math.floor(Math.random() * 3);

const result = `Player chose ${choices[player]}, computer chose ${choices[computer]}.`;
if (player === computer) {
    console.log(result + " It's a tie!");
} else if (
    (player === 0 && computer === 2) || 
    (player === 1 && computer === 0) ||  
    (player === 2 && computer === 1)    
) {
    console.log(result + " Player wins!");
} else {
    console.log(result + " Bot wins!");
}