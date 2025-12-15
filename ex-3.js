// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore = 99999
for (let i = 0; i < scores.length; i++) {
    if (scores[i] < minScore) {
        minScore = scores[i]
    }
    
}

console.log(minScore);



// หลังจากดูเฉลย

// let numbers = [100, 20, 3, 1000];
// let minNumber;

// for (let i = 0; i < numbers.length; i++) {
//   if (i === 0) {
//     minNumber = numbers[i];
//   } else if (minNumber > numbers[i]) {
//     minNumber = numbers[i];
//   }
// }

// console.log(minNumber);

//เข้าใจว่าเป็นการกำหนด (if === 0) {minNumber = number{i}} เพื่อให้การที่เราเริ่มตั้งจาก i=0 ค่า i จาก 0 จะกลายเป็นตัวแรกของ loop ซึ่งคือ 100 ทำให้ผลออกมาไม่ใช่ 0 เหมือนเวลาทำแบบปกติ 