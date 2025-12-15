// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here
//Sol1
console.log(`Solution1`);
for (let index = 0; index < companyName.length; index++) {
    console.log(`Number ${index+1} character is ${companyName[index]}`);
}

//Sol2
console.log(`\nSolution2`);
for (const index in companyName) {
    console.log(`Number ${parseInt(index)+1} character is ${companyName[index]}`);
}

