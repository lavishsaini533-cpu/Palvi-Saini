// -------------------------------------------------Var---------------------------------------

// var a= 10;
// console.log(a);


//---------------------------------------------------let---------------------------------------

//let x=10;
//x=15;
//console.log(x);

//---------------------------------------------------const-------------------------------------

//const a=12;
//console.log(a);


//------------------redeclaring a let variable in the same scope and observe the error---------

//let x = 10;
//let x = 20;   

//console.log(x);


//-------------------create a constant object and modify its properties---------------------------

//const user = {
 // name: "Palvi",
 // role: "Tester",
  //experience: 1
//};

//user.role = "SDET";
//user.experience = 2;

//console.log(user);

//----------------------------------function scope---------------------------------------------------

// function sum() {
//   console.log(a);
//   var a=10;
//  console.log(a);

// }

// sum();

//---------------------------------------block scope-------------------------------------
// function sum() {
//   let a = 10;

//   {
//     let b = 20;     // block scoped
//     console.log(b); 
//   }

//   console.log(a);  
  
// }

// sum();

//----------------Program to declare and print a variable using var----------------------------------
// const prompt = require("prompt-sync")();
// var a = Number(prompt("Enter value of a: "));
// console.log("value of a is: ",a);

//----------------Program to declare and print a variable using let----------------------------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("Enter value of a: "));
// console.log("value of a is: ",a);

//----------------Program to declare a constant using const-------------------------------------------
// const prompt = require("prompt-sync")();
// const a = Number(prompt("Enter value of a: "));
// console.log("value of a is: ",a);

//----------------Program to reassign a value to let variable-----------------------------------------
// const prompt = require("prompt-sync")();
// let a = prompt("Enter value of a :");
// console.log("Initial value:", a);


// b = prompt("Enter a new value of a :");
// console.log("Reassigned value:", b);


//----------------------------1). Program to declare and print  variable using var----------------------
// const prompt = require("prompt-sync")();

// var name = "Palvi";
// console.log("Name is:", name);


//-------------------------------- 2. Program to declare and print a variable using let-------------------
// const prompt = require("prompt-sync")();
// let age = 21;
// console.log("Age is:", age);

//------------------------------------ 3. Program to declare a constant using const--------------------------
// const prompt = require("prompt-sync")();
// const country = "India";
// console.log("Country:", country);

//---------------------------------------- 4. Program to reassign a value to a let variable--------------
// const prompt = require("prompt-sync")();
// let score = 50;
// console.log("Initial score:", score);
// score = 80;
// console.log("Updated score:", score);

//------------------------------------- 5. Program to show redeclaration behavior of var-----------------
// const prompt = require("prompt-sync")();
// var x = 10;
// console.log("First value:", x);

// var x = 20; // redeclaration allowed
// console.log("Redeclared value:", x);

//-------------------------------------- 6. Program to demonstrate block scope using let-------------------
// const prompt = require("prompt-sync")();
// let a = 10;

// {
//     let a = 20; // block scoped
//     console.log("Inside block:", a);
// }

// console.log("Outside block:", a);

//------------------------------------------ 7. Program to demonstrate function scope using var-----------
// const prompt = require("prompt-sync")();

// function demo() {
//     var message = "Hello from function";
//     console.log(message);
// }

// demo();
// // console.log(message); 

//------------------------------- 8. Program to store and print multiple variables in one output---------
// const prompt = require("prompt-sync")();

// let name = "Palvi";
// let course = "JavaScript";
// let year = 2026;

// console.log("Name:", name, "| Course:", course, "| Year:", year);

//--------------------------- 9. Program to swap values of two variables-----------------------------
// const prompt = require("prompt-sync")();

// let a = 5;
// let b = 10;

// console.log("Before swap: a =", a, ", b =", b);

// let temp = a;
// a = b;
// b = temp;

// console.log("After swap: a =", a, ", b =", b);

//----------------------------- 10. Program to declare a variable without assigning a value---------------
// const prompt = require("prompt-sync")();
// let x;
// console.log("Value of x:", x);
// console.log("Type of x:", typeof x);


