// Exercise #2: Sum the Numbers
let numbers = [10, 20, 30, 40, 50];
let total = 0;
// Start coding here
let productPrices =numbers;
for (const productPrice of productPrices) {
    total+=productPrice;
}
console.log(total);

let totalSol2=productPrices.reduce((sum,productPrice)=>sum+productPrice,0);
console.log(totalSol2);
