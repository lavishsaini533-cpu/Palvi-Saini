//--------------------------------implement arithemetic operators------------------------------

// console.log(10+2);
// console.log(10-2);
// console.log(100/10);
// console.log(10*10);
// console.log(123%10);


//-------------------------------------------ARITHMETIC OPERATORS-----------------------------------------

//--------------------------------1). Write a program to add 2 numbers------------------------------------
// const prompt=require("prompt-sync")();
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));

// let sum = a + b;
// console.log("Sum =", sum);

//---------------------------------2). WAP to find remainder of 2 numbers----------------------------------
// const prompt=require("prompt-sync")();
// let a = Number(prompt("Enter dividend:"));
// let b = Number(prompt("Enter divisor:"));

// let remainder = a % b;
// console.log("Remainder =", remainder);

//---------------------------------3). WAP to calculate square and cube of a number-------------------------
// const prompt=require("prompt-sync")();
// let n = Number(prompt("Enter a number:"));

// console.log("Square =", n * n);
// console.log("Cube =", n * n * n);


//----------------------------------- 4). Program to calculate total and average marks
// const prompt=require("prompt-sync")();
// let m1 = Number(prompt("Enter marks 1:"));
// let m2 = Number(prompt("Enter marks 2:"));
// let m3 = Number(prompt("Enter marks 3:"));

// let total = m1 + m2 + m3;
// let average = total / 3;

// console.log("Total Marks =", total);
// console.log("Average Marks =", average);


//--------------------------------------------ASSIGNMENT OPERATORS--------------------------------------

//---------------------------- 5). Program to demonstrate assignment operators--------------------------
// const prompt=require("prompt-sync")();
// let a = 10;

// a += 5;   // a = a + 5
// console.log("After += :", a);

// a -= 3;   // a = a - 3
// console.log("After -= :", a);

// a *= 2;   // a = a * 2
// console.log("After *= :", a);

// a /= 4;   // a = a / 4
// console.log("After /= :", a);

// a %= 3;   // a = a % 3
// console.log("After %= :", a);

//--------------------------------------- 6). Program to update salary using += -----------------------------
// const prompt=require("prompt-sync")();
// let salary = Number(prompt("Enter current salary:"));
// let increment = Number(prompt("Enter increment amount:"));

// salary += increment;

// console.log("Updated Salary =", salary);


//-----------------------------------------------COMPARISON OPERATORS-----------------------------------
//----------------------------------- 7). Program to compare two numbers using == and === ----------------
// const prompt=require("prompt-sync")();
// let a = prompt("Enter first value:");
// let b = prompt("Enter second value:");

// console.log("Using == :", a == b);
// console.log("Using === :", a === b);

//--------------------------------------- 8). Program to check which number is greater-------------------
// const prompt=require("prompt-sync")();
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));

// if (a > b) {
//   console.log(a, "is greater");
// } else if (b > a) {
//   console.log(b, "is greater");
// } else {
//   console.log("Both numbers are equal");
// }

//--------------------------------------9). Program to check eligibility for voting--------------------
// const prompt = require("prompt-sync")();

// let age = Number(prompt("Enter your age: "));

// if (age >= 18) {
//   console.log("Eligible for voting");
// } else {
//   console.log("Not eligible for voting");
// }


//--------------------------------------------------LOGICAL OPERATORS-------------------------------

//------------------------------------ 10). Program to check login using username and password-------
// const prompt = require("prompt-sync")();
// let username = prompt("Enter username: ");
// let password = prompt("Enter password: ");

// if (username === "palvi" && password === "palvi123") {
//   console.log("Login successful");
// } else {
//   console.log("Invalid username or password");
// }

//--------------------------------------11). Program using AND operator for eligibility criteria---------------
// const prompt = require("prompt-sync")();

// let age = Number(prompt("Enter age: "));
// let nationality = prompt("Enter nationality: ");

// if (age >= 18 && nationality === "Indian") {
//   console.log("Eligible");
// } else {
//   console.log("Not eligible");
// }

//-----------------------------------------12). Program using OR operator for access control-------------
// const prompt = require("prompt-sync")();

// let role = prompt("Enter role: ");

// if (role === "Admin" || role === "Manager") {
//   console.log("Access granted");
// } else {
//   console.log("Access denied");
// }


//-----------------------------------------------UNARY AND TERNARY OPERATORS---------------------------
//--------------------------------------------13). Program to increment a value------------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// num++;

// console.log("Incremented value =", num);

//---------------------------------------- 14). Program to find data type of different values-------------
// const prompt = require("prompt-sync")();
// let a = 10;
// let b = "Hello";
// let c = true;
// let d;

// console.log("Type of a:", typeof a);
// console.log("Type of b:", typeof b);
// console.log("Type of c:", typeof c);
// console.log("Type of d:", typeof d);



//--------------------------------- 15. Program to calculate Simple Interest-----------------------------
// const prompt = require("prompt-sync")();
// let P = Number(prompt("Enter Principal: "));
// let R = Number(prompt("Enter Rate of Interest: "));
// let T = Number(prompt("Enter Time (years): "));

// let SI = (P * R * T) / 100;
// console.log("Simple Interest =", SI);


//-----------------16). Program to calculate area and perimeter of a circle --------------------------
// const prompt = require("prompt-sync")();
// let radius = Number(prompt("\nEnter radius of circle: "));
// const pi = 3.14;

// let area = pi * radius * radius;
// let perimeter = 2 * pi * radius;

// console.log("Area of Circle =", area);
// console.log("Perimeter of Circle =", perimeter);


//-------------------------17). Program to convert Celsius to Fahrenheit ------------------------------
// const prompt = require("prompt-sync")();
// let celsius = Number(prompt("\nEnter temperature in Celsius: "));
// let fahrenheit = (celsius * 9/5) + 32;

// console.log("Temperature in Fahrenheit =", fahrenheit);


//------------------------18). Program to check whether a year is a leap year ------------------------
// const prompt = require("prompt-sync")();
// let year = Number(prompt("\nEnter a year: "));

// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }


//----------------------19). Program to check whether a number is positive, negative, or zero------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("\nEnter a number: "));

// if (num > 0) {
//     console.log("Positive Number");
// } else if (num < 0) {
//     console.log("Negative Number");
// } else {
//     console.log("Zero");
// }


//------------------------20). Program to find the largest of three numbers ----------------------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("\nEnter first number: "));
// let b = Number(prompt("Enter second number: "));
// let c = Number(prompt("Enter third number: "));

// if (a >= b && a >= c) {
//     console.log("Largest number is", a);
// } else if (b >= a && b >= c) {
//     console.log("Largest number is", b);
// } else {
//     console.log("Largest number is", c);
// }


//--------------------------------21). Program to calculate total marks and percentage-----------
// const prompt = require("prompt-sync")();
// let m1 = Number(prompt("\nEnter marks of subject 1: "));
// let m2 = Number(prompt("Enter marks of subject 2: "));
// let m3 = Number(prompt("Enter marks of subject 3: "));
// let m4 = Number(prompt("Enter marks of subject 4: "));
// let m5 = Number(prompt("Enter marks of subject 5: "));

// let total = m1 + m2 + m3 + m4 + m5;
// let percentage = (total / 500) * 100;

// console.log("Total Marks =", total);
// console.log("Percentage =", percentage + "%");


//---------------------------22). Program to check whether a student is passed or failed-----------------
// const prompt = require("prompt-sync")();
// let marks = Number(prompt("Enter student marks: "));

// if (marks >= 40) {
//     console.log("Student is PASSED");
// } else {
//     console.log("Student is FAILED");
// }



//-----------------------------------23). Program to calculate gross salary -------------------------
// const prompt = require("prompt-sync")();
// let basicSalary = Number(prompt("\nEnter basic salary: "));
// let hra = basicSalary * 0.20;   // 20% HRA
// let da = basicSalary * 0.10;    // 10% DA

// let grossSalary = basicSalary + hra + da;
// console.log("Gross Salary =", grossSalary);


//----------------------------------24). Program to check whether a number is even or odd ------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("\nEnter a number: "));
// if (num % 2 === 0) {
//     console.log("Even Number");
// } else {
//     console.log("Odd Number");
// }


//----------------------------------25). Program to compare two values using == and === ------------------
// const prompt = require("prompt-sync")();
// let x = prompt("\nEnter first value: ");
// let y = prompt("Enter second value: ");

// console.log("Using == :", x == y);
// console.log("Using === :", x === y);


// --------------------------26). Program to demonstrate pre-increment and post-increment --------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("\nEnter a number: "));

// console.log("Pre-increment:", ++a);
// console.log("Post-increment:", a++);
// console.log("After post-increment:", a);


// 27). Program to demonstrate pre-decrement and post-decrement --------------------------------------
// const prompt = require("prompt-sync")();
// let b = Number(prompt("\nEnter a number: "));

// console.log("Pre-decrement:", --b);
// console.log("Post-decrement:", b--);
// console.log("After post-decrement:", b);


//---------------------------------28). Program to verify login using logical AND and OR -----------------
// const prompt = require("prompt-sync")();
// let username = prompt("\nEnter username: ");
// let password = prompt("Enter password: ");

// if (username === "admin" && password === "1234") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Login");
// }


//-------29). Program to check whether a number lies within a given range using logical operators. -----
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// let min = Number(prompt("Enter minimum range: "));
// let max = Number(prompt("Enter maximum range: "));
// if (num >= min && num <= max) {
//     console.log($(num), " lies within the range ", $(min), " to ", $( max));
// } else {
//     console.log($(num), " does NOT lie within the range ", $(min), " to ", $( max));
// }



//-----------------30). Program to demonstrate type coercion during arithmetic operators. -------------
// const prompt = require("prompt-sync")();
// let a = prompt("Enter first value: ");
// let b = prompt("Enter second value: ");
// console.log("Addition (+) :", a + b);        // String concatenation
// console.log("Subtraction (-) :", a - b);     // String → Number
// console.log("Multiplication (*) :", a * b);  // String → Number
// console.log("Division (/) :", a / b);        // String → Number



