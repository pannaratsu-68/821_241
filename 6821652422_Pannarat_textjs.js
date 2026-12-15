// string, number, boolean
let name = "Joe"; // string
let age = 20; // num
let inStudent = true; // boolean

const PI = 3.14; // constant ค่าคงที่เปลี่ยนไม่ได้
name = "Jane";

console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);

/*
== คือ เท่ากับ
!= คือ ไม่เท่ากับ
< คือ น้อยกว่า
> คือ มากกว่า
<= คือ น้อยกว่าหรือเท่ากับ
>= คือ มากกว่าหรือเท่ากับ
*/

/**
 + คือ บวก
 - คือ ลบ
 * คือ คูณ
 / คือ หาร
 % คือ หารเอาเศษ
 */

let x = 10;
let y = 20;

let sum = x + y;
console.log("คำตอบ:", sum);

let a = 10;
let b = 3;
let c = a % b; // แก้เป็น % (หารเอาเศษ) ให้ตรงกับคอมเมนต์ด้านบน
console.log("คำตอบ:", c);

// if else statement
if (x > y) {
    console.log("x is greater than y");
} else if (x < y) {
    console.log("x is less than y");
} else {
    console.log("x is equal to y");
}

let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}