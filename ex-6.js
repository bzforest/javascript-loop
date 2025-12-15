// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
//Sol1
console.log(`Solution1`);
reversedCompanyName = "";
for (let index = companyName.length-1; index >=0; index--) {
   reversedCompanyName+=companyName[index];
}
console.log(reversedCompanyName);

//Sol2
console.log(`\nSolution2: Codewars`);
reversedCompanyName = "";
reversedCompanyName = companyName
  .split("")
  .reverse()
  .reduce((sum, char) => sum + char);
console.log(reversedCompanyName);
