// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here
let studentScores = scores; // ไม่เปลี่ยนแปลง Raw data
minScore = studentScores[0]; //ไม่เพิ่มค่าที่อาจทำให้ data ผิดเพี้ยนได้
// Sol1
for(let i =0;i<studentScores.length;i++){
    if(studentScores[i]<minScore)minScore=studentScores[i];
}
console.log(minScore);

// Sol2
minScore = studentScores[0];
studentScores.forEach(
  (score) => (minScore = minScore > score ? score : minScore)
);
console.log(minScore);

// Sol3
minScore = Math.min(...studentScores);
console.log(minScore);
