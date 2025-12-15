// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here

for (let i = 0; i < restaurants.length; i++) {
    let name = restaurants[i];
    let message = `Restaurant Name: ${name}`;
    newRestaurants.push(message);
    
}

console.log(newRestaurants);
