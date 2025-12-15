// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = ""; // ไว้รอรับค่า

for (let i = companyName.length-1; i >= 0; i--) {
    // ที่เริ่มจาก .length - 1 เป็นเพราะหมายถึง เริ่มจากตัวสุดท้าย
    // สลับที่จากเดิม i=0 เป็น i >= 0 มีความหมายว่า ทำจนถึงตัวแรกสุด
    // ถ้า i++ จะหมายถึง เพิ่มขึ้นไปเรื่อยๆทีละ 1 กลับกัน ถ้า i-- แปลว่า ลดลงทีละ 1 เพื่อถอยหลัง
    console.log(companyName[i])
    reversedCompanyName = reversedCompanyName + companyName[i]
    // reversedCompanyName += companyName[i]  **เหมือนกัน
    // ตรงนี้คือตัวแปรที่เอาไว้รองรับค่า ให้ตัวอักษรมารวมเป็นประโยคเดียวกัน จากเดิมแสดงทีละตัว เพราะคำสั่ง loop มันจะแสดงทีละตัว ทีละบรรทัด
}
console.log(reversedCompanyName);




// หลังจากดูเฉลย จริงๆทำแค่
// for (let i = 0; i < companyName.length; i++) {
//     reversedCompanyName = companyName[i] + reversedCompanyName;
//   }
  
//   console.log(reversedCompanyName);

// เป็นการเปลี่ยนโค้ดจากปกติที่เราเขียน
// reversedCompanyName = reversedCompanyName + companyName[i];  ** ซึ่งหมายถึงเรียงต่อท้ายไปเรื่อยๆ กลายเป็น
// reversedCompanyName = companyName[i] + reversedCompanyName; ** ซึ่งหมายถึง นำมาเรียงต่อด้านหน้า T  //   eT  //  ceT  ......