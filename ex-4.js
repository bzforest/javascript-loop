// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];

for (let i = 0; i < restaurants.length; i++) {
    console.log(restaurants[i])
    newRestaurants.push(`Restaurant Name: ${restaurants[i]}`);
    //เตือนตัวเองไว้ว่า ถ้าใช้ = จะเป็นการแทนค่า แล้วผมออกมา จะได้ออกมาแค่ loop ล่าสุด เช่น Restaurant Name: Nabezo เพราะงั้นกลับมาอ่านอีกที ต้องใช้ .push
}

console.log(newRestaurants);
