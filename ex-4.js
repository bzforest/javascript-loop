// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
let restaurantNames=restaurants;

// Sol1
for (let i = 0; i < restaurantNames.length; i++) {
    newRestaurants[i]="Restaurant Name: "+restaurantNames[i];
}
console.log('Sol1');
console.log(newRestaurants);


// Sol2
newRestaurants=[];
for (const restaurant of restaurantNames) {
    newRestaurants.push(`Restaurant Name: ${restaurant}`);
}
console.log('Sol2');
console.log(newRestaurants);