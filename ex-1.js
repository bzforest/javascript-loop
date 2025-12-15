// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here
let newScores=scores;
for (let i = 0; i < newScores.length; i++) {
    newScores[i]-=10;
}
console.log(newScores);
