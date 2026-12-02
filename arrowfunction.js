// Arrow functions Without Input & Without Return
// // 1.Number Pyramid
// let numberPattern = () => {
//     for (let i = 1; i <= 5; i++) {
//         let row = "";
//         for (let j = 1; j <= i; j++) {
//             row = row + j + " ";
//         }
//         console.log(row);
//     }
// };
// numberPattern();

// //2.Print Perfect Numbers
// let perfectNumbers = () => {
//     for (let num = 1; num <= 100; num++) {
//         let sum = 0;
//         for (let i = 1; i < num; i++) {
//             if (num % i == 0) {
//                 sum = sum + i;
//             }
//         }
//         if (sum == num) {
//             console.log(num);
//         }
//     }
// };
// perfectNumbers();

// // 3.Print a Multiplication Table
// let multiplicationTable = () => {
//     let num = 8;
//     for (let i = 1; i <= 10; i++) {
//         console.log(num + " x " + i + " = " + (num * i));
//     }
// };
// multiplicationTable();

// // Arrow functions With Input & Without Return
// //Check Strong Number
// let checkStrong = (num) => {
//     let original = num;
//     let sum = 0;
//     while (num > 0) {
//         let ld = num % 10;
//         let fact = 1;
//         for (let i = 1; i <= ld; i++) {
//             fact = fact * i;
//         }
//         sum = sum + fact;
//         num = (num - ld) / 10;
//     }
//     if (sum == original) {
//         console.log(original + " is a Strong Number");
//     }
//     else {
//         console.log(original + " is not a Strong Number");
//     }
// };
// checkStrong(145);

// // Find Second Largest of Three Numbers
// let secondLargest = (a, b, c) => {
//     let largest;
//     let second;
//     if (a > b && a > c) {
//         largest = a;
//         second = b > c ? b : c;
//     }
//     else if (b > a && b > c) {
//         largest = b;
//         second = a > c ? a : c;
//     }
//     else {
//         largest = c;
//         second = a > b ? a : b;
//     }
//     console.log("Second largest =", second);
// };
// secondLargest(45, 78, 62);

// // Calculate Parking Charge
// let parkingCharge = (hours) => {
//     let charge;
//     if (hours <= 2) {
//         charge = hours * 20;
//     }
//     else {
//         charge = (2 * 20) + ((hours - 2) * 30);
//     }

//     console.log("Parking Charge =", charge);
// };
// parkingCharge(5);


// // Arrow functions Without Input & With Return
// // Find Sum of Odd Numbers
// let oddSum = () => {
//     let sum = 0;
//     for (let i = 1; i <= 50; i++) {

//         if (i % 2 != 0) {
//             sum = sum + i;
//         }
//     }
//     return sum;
// };
// let result = oddSum();
// console.log("Sum of odd numbers =", result);

// // Find Smallest Digit
// let smallestDigit = () => {
//     let num = 583726;
//     let smallest = 9;
//     while (num > 0) {
//         let digit = num % 10;
//         if (digit < smallest) {
//             smallest = digit;
//         }
//         num = (num - digit) / 10;
//     }
//     return smallest;
// };
// let result = smallestDigit();
// console.log("Smallest digit =", result);

// // Calculate Total and Average
// let calculateAverage = () => {
//     let m1 = 80;
//     let m2 = 75;
//     let m3 = 90;
//     let m4 = 85;
//     let total = m1 + m2 + m3 + m4;
//     let average = total / 4;
//     return average;
// };
// let result = calculateAverage();
// console.log("Average =", result);

// // Arrow functions With Input & With Return
// // Find GCD
// let findGCD = (a, b) => {
//     let smaller;
//     if (a < b) {
//         smaller = a;
//     }
//     else {
//         smaller = b;
//     }
//     let gcd = 1;

//     for (let i = 1; i <= smaller; i++) {

//         if (a % i == 0 && b % i == 0) {
//             gcd = i;
//         }
//     }
//     return gcd;
// };
// let result = findGCD(24, 36);
// console.log("GCD =", result);

// // Calculate Discounted Price
// let discountedPrice = (price, discount) => {
//     let discountAmount = (price * discount) / 100;
//     let finalPrice = price - discountAmount;
//     return finalPrice;
// };
// let result = discountedPrice(2000, 15);
// console.log("Final Price =", result);

// Convert Minutes to Hours and Minutes
let convertTime = (minutes) => {
    let hours = (minutes - (minutes % 60)) / 60;
    let remainingMinutes = minutes % 60;
    return hours + " hours " + remainingMinutes + " minutes";
};
let result = convertTime(145);
console.log("Time =", result);