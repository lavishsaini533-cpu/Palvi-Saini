//------------------------1). Take a year as input and print whether it is a leap year-----------------------------
// let year = 2020;

// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//     console.log("It is a Leap Year");
// } else {
//     console.log("It is not a Leap Year");
// }



//---------------------2). Input marks of a student and print grade (A, B, C, F) using if-else if-else.
// const prompt= require("prompt-sync")();
// let marks = Number(prompt("Enter marks:"));
// if(marks>95) {
//     console.log("You got A grade");
// }
// else if(marks < 80 && marks > 70) {
//     console.log("you got B grade");
// } 
// else if(marks < 70 && marks > 33) {
//     console.log("You got C grade");
// }
// else {
//     console.log("You got F grade");
// }



//-----------3). Input a number and checks if it lies between 10 and 50 and whether it is even
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// if (num >= 10 && num <= 50 && num % 2 === 0) {
//     console.log("The number lies between 10 and 50 and is even");
// } 
// else {
//     console.log("The number does not lies between 10 and 50. Also, this is not an even number");
// }



//------------4). Take a username and password, verify against predefined credentials, print success/failure--
// const prompt = require("prompt-sync")();
// let username = prompt("Enter username: ");
// let password = prompt("Enter password: ");

// if (username === "Palvi" && password === "Palvi.123") {
//     console.log("Login Successful");
// } else {
//     console.log("Login Failed");
// }



//--------------------5). Input three number Print the largest---------------------------------------
//const prompt = require("prompt-sync")();
// let a = Number(prompt("Enter first number: "));
// let b = Number(prompt("Enter second number: "));
// let c = Number(prompt("Enter third number: "));

// if (a > b && a > c) {
//     console.log("a is the largest number");
// } else if (b > a && b > c) {
    
//     console.log("b is the largest number");
// } else {
//     console.log("c is the largest number");
// }



//-------------6). Input a characteracter and check if it is a vowel or consonant---------------------
// const prompt = require("prompt-sync")();
// let character = prompt("Enter a character:").toUpperCase();
// if(character === "A" || character === "E" || character === "I" || character === "O" || character === "U") {
//     console.log("character is a vowel");
// }
// else{
//     console.log("character is a consonant");
// }



//------------7). Input a number and print whether it positive, negative, or zero. ---------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// if(num > 0)
// {
//     console.log("number is positive");
// }
// else if(num < 0) {
//     console.log("number is negative");
// }
// else{
//     console.log("number is zero");
// }



//--------------8). Input two numbers and an operator (+, -, *, /), print the result. -------------------
// const prompt = require("prompt-sync")();
// let num1 = Number(prompt("Enter number 1: "));
// let num2 = Number(prompt("Enter number 2: "));
// let operator = prompt("Enter operator(+, -, *, /): ");
// let ans;
// switch (operator) {
//   case "+":
//     ans = num1 + num2;
//     break;

//   case "-":
//     ans = num1 - num2;
//     break;

//   case "*":
//     ans = num1 * num2;
//     break;

//   case "/": 
//       ans = num1 / num2;
//     break;

//   default:
//     console.log("Invalid operator");
//     return;
// }
// console.log("result:", ans);



//------------9). Input a day number (1-7) and print the day name using switch. -------------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a day number (1-7): "));
// let dayName;
// switch(num)
// {
//     case 1:
//         dayName = "monday";
//         break;

//     case 2:
//         dayName- "tuesday";
//         break;
        
//     case 3:
//         dayName="wednesday";
//         break;
    
//     case 4:
//         dayName="thursday";
//         break;

//     case 5:
//         dayName="friday";
//         break;

//     case 6:
//         dayName="saturday";
//         break;

//     case 7:
//         dayName="sunday";
//         break;

//  default:
//     console.log("Invalid day number");
//     return;
// }

// console.log("The day is:", dayName);



//--------10). Input total bill amount, apply discount if total > 1000, print final price. --------------
// const prompt = require("prompt-sync")();
// let total = Number(prompt("Enter total bill amount: "));
// let finalPrice;

// // Apply discount
// if (total > 1000) {
//   let discount = total * 0.10; // 10% discount
//   finalPrice = total - discount;
//   console.log("Discount applied: 10%");
// } else {
//   finalPrice = total;
//   console.log("No discount applied");
// }

// console.log("Final price to pay:", finalPrice);