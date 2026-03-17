//================================== DATE = 12 - FEBRUARY - 2026 ========================================


//function is a reusable block of code that performs a specific task.
//hoisted --> memory is allocated before execution ( var is hoisted , let is not hoisted)
//can be called before definition

//only func declaration are fully hoisted in js. 
//a func expression is when a func is stored inside a variable.


//---------------------------------------------SIMPLE FUNCTION -----------------------------------------

// function add(a,b)
// {
//     return(a+b);
// }
// console.log(add(5,5));

//---concept of 'this' in a simple function (inside an object)
// const person = {
//   name: "Palvi",
//   greet: function () {
//     console.log(this.name);
//   }
// };

// person.greet();                               // Palvi


//---- 'this' inside function accessing multiple properties ----------------------
// const student = {
//   name: "Palvi",
//   branch: "CSE",
//   info: function () {
//     console.log(this.name + " " + this.branch);
//   }
// };

// student.info();                                             // Palvi CSE



//---------------------------------------------ANONYMOUS FUNCTIONS--------------------------------------

// method 1 : using another variable
// const sum =  function(a=5,b=10) {
//   console.log(a+b);
// };
// sum();

//method 2: callback method  -----------> A callback function is a function that is passed as an argument to another function              
                                                        //setTimeout() is a JavaScript timer function.
// setTimeout(function() {                                                    
//     console.log("hii!!!!")} 
//     ,6000);


//method 3 : immediate call
// console.log("hii");
// (function() {
//     console.log("heyy");
// })
// ();



//-----------------------------------------------ARROW FUNCTIONS--------------------------------------
//provide shorter and cleaner syntax for writting function

//--1). basic--------------
// const greet = () => {
//     console.log("hello")
// };
// greet()

//--2). single parameter----------------
// const cube = x => {
//   console.log(x*x*x);
// }
// cube(3);

//--3). multiple parameters---------------
// const add = (a,b,c) => {
//     console.log(a+b+c);
// };
// add(5,10,6);

//-- 4). single line-------------------------
// const add = (a,b) => a+b ;
// console.log(add(5,4));

//-- 5). returning object (use parentheses) ---------------
// const getUser = () =>  ({name: "palvi", age:20})
// console.log(getUser());


//--6). concept of 'this' in arrow functions--------------------
// const obj = {
//     name: "Palvi", 
//     rollNo: "2200484" ,
//     batch: function() {
//         console.log(this.name + " " + this.rollNo)
//     }
// };
// obj.batch();



//-----------------------------------------ARGUMENTS---------------------------------------------
// function showArg() {
//   console.log(arguments);
// }
// showArg(10, 20, 30);


//--------------------------------------DEFAULT PARAMETERS--------------------------------------
//Evaluated at function call time
//can use previous parameters

// function add( a =0, b=0) {
//     console.log(a+b)
// };
// add();                                // 0
// add(5);                               // 5
// add(12,12);                           // 24



//-------------------------------------REST and SPREAD ------------------------------------------

//--Rest  --> used in function parameters
            // collects multiple values into one array

//--Method 1 -- Rest in functions
// function sum(...numbers) {
//   let total = 0;
//   for (let n of numbers) {
//     total += n;
//   }
//   console.log(total);
// }
// sum(10, 20);       
// sum(1, 2, 3, 4);   

//--Method 2 -- Rest with other parameters
// function show(a, b, ...rest) {
//   console.log(a);
//   console.log(b);
//   console.log(rest);
// }
// show(1, 2, 3, 4, 5);


//--- Spread --> Used while calling functions or working with arrays/objects
              // Spreads values out

// Method 1 -- Spread in function call
// function add(a, b, c) {
//   console.log(a + b + c);
// }
// const nums = [10, 20, 30];
// add(...nums); 

// Method 2 -- Spread with arrays
// const a = [1, 2];
// const b = [3, 4];
// const c = [...a, ...b];
// console.log(c);


// Method 3 -- Spread with objects --
// const user = { name: "Palvi", age: 20 };
// const newUser = { ...user, city: "Delhi" };
// console.log(newUser);

// Method 4 -- Copying Arrays/Objects
// const arr1 = [1, 2, 3];
// const arr2 = [...arr1];
// arr2.push(4);
// console.log(arr1); 


//------------------------------------------SCOPE---------------------------------------------
//---------- 1). Global scope -----> Variables declared outside any function or block
                                    // They are accessible everywhere in the program
                                    //Global scope variables are accessible everywhere, but overusing them is dangerous.
// Example of global scope                      
// let x = 10;

// function show() {
//   console.log(x);
// }

// show();                            // 10
// console.log(x);                    // 10


// Example  -- Global Scope inside function  -->
// let msg = "Hello";

// function greet() {
//   console.log(msg);
// }

// greet();                           // Hello


//Example --- var in Global Scope -->
// var a = 5;
// console.log(window.a);                                //not defined

 
//Example -- let & const in Global Scope
// let b = 20;
// const c = 30;

// console.log(window.b);                                //undefined
// console.log(window.c);                                //undefined



// ----------- 2). function scope ------> Variables declared inside a function
                                        // They are accessible only inside that function

// ---- Basic Example ----------
// function test() {
//   let x = 10;
//   console.log(x);
// }

// test();                              // 10
// console.log(x);                      // error


//---- var is function scoped --------
// function demo() {
//   var a = 5;

// }


// console.log(a);                         // Error


//---- let & const in function scope -----------
// function show() {
//   let b = 10;
//   const c = 20;
//   console.log(b, c);
// }

// show();                                    // 10 20


//---- Function parameters are function scoped  -------
// function greet(name) {
//   console.log(name);
// }

// greet("Palvi");                               // Palvi
// console.log(name);                            // Error


//---- Function scope vs Block block ---------
// function example() {
//   if (true) {
//     var x = 10;
//     let y = 20;
//   }

//   console.log(x);                              // 10
//   console.log(y);                              // Error
// }



// -----------3). Block Scope ---> Variables are declared inside {} (blocks)
                                  // Accessible only inside that block

//-- let and const are block scoped-----
// if (true) {
//   let x = 10;
//   const y = 20;
// }

// console.log(x);                              //Error
// console.log(y);                              //Error


//-- var is not block scoped -----
// if (true) {
//   var a = 5;
// }

// console.log(a);                                // 5


//---- Block scope in loops------
// for (let i = 0; i < 3; i++) {
//   console.log(i);
// }

// console.log(i);                                //Error


//-- same loop with var ---------------
// for (var j = 0; j < 3; j++) {
//   console.log(j);
// }

// console.log(j);                         // 3


//-- Nested blocks -----------
// {
//   let a = 10;
//   {
//     let b = 20;
//     console.log(a);                            // 10
//     console.log(b);                            // 20
//   }
//   console.log(b);                              // Error
// }



//4). closure scope -->  A closure is created when a function remembers variables from its outer scope, even after the outer function has finished executing.
                        // inner function + remembered outer variable.

// -- Example of basic closure ------
// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// const fn = outer();
// fn();                                                 // 1
// fn();                                                 // 2
// fn();                                                 // 3

// // outer() runs and returns inner
// // count is not destroyed
// // inner() remembers count


// -- Another example -------------
// function greet(name) {
//   return function () {
//     console.log("Hello", name);
//   };
// }

// const sayHi = greet("Palvi");
// sayHi();                                                      // Hello Palvi


// ----- Closure in loops ------------
// for (var i = 1; i <= 3; i++) {
//   setTimeout(function () {
//     console.log(i);
//   }, 5000);
// }


//--- Using let --------------
// for (let i = 1; i <= 3; i++) {
//   setTimeout(function () {
//     console.log(i);
//   }, 1000);
// }



//5). lexical scope  --> based on where a code is written
                      // Scope is decided at compile time, not runtime.
                      // A function can access variables defined in its outer scope, based on code structure.

// ----Simple example -----
// let a = 10;

// function outer() {
//   let b = 20;

//   function inner() {
//     console.log(a);
//     console.log(b);
//   }

//   inner();                // inner() can access its own scope, outer scope and global scope. 
// }

// outer();


//---- Lexical Scope Chain ------- : // JavaScript looks for variables in this order :
                                     // a). Local scope
                                     // b). Parent scope
                                     // c). Global scope

// let a = 1;

// function one() {
//   let b = 2;

//   function two() {
//     let c = 3;
//     console.log(a, b, c);
//   }

//   two();
// }

// one();


//---- Lexical scope + arrow function ------------
// const obj = {
//   name: "Palvi",
//   greet: function () {
//     const sayHi = () => {
//       console.log(this.name);
//     };
//     sayHi();
//   }
// };

// obj.greet();                                       // Palvi














//==================================== DATE = 13 - FEBRUARY - 2026 =======================================

//----1). function to check whether a number is even or odd.
// const prompt = require("prompt-sync")();
// const a = Number(prompt("enter value of a: "));
// const evenOrOdd = a => {
//     if(a % 2 == 0) {
//         console.log("number is even");
//     }
//     else{
//         console.log("number is odd ");
//     }
// }
// evenOrOdd(a);

//----2). Write a function that returns the square of a number.
// const prompt = require("prompt-sync")();
// const x = Number(prompt("Enter value of x: "));
// const square = x => {
//     console.log(x*x);
// };
// square(x);

//----3).Write a function that accepts two values and return the larger value. 
// const prompt =require("prompt-sync")();
// const a = Number(prompt("enter value of a: "));
// const b = Number(prompt("enter value of b: "));
// const largerValue = (a , b) => {
//     if(a>b) {
//         console.log("a is larger");
//     }
//     else {
//         console.log("b is larger");
//     }
// }
// largerValue(a,b);

//----4). Write a function that takes a string and returns its reverse.
// const prompt = require("prompt-sync")();
// const a = prompt("enter a :");
// function reverseString(a) {
//     console.log(a.split('').reverse().join(''));
// }
// reverseString(a);

//----5). Write a function that calculates factorial of a number.
// const prompt = require("prompt-sync")();
// const a = prompt("enter value of a :");
// const factorial = a => {
//     let factorial =1;
//     for( let i=1 ; i<=a ; i++){
//         factorial *= i;
//     }
//     console.log("factorial is: ", factorial);
// }
// factorial(a);

//----6).Write a function to check whether a number is prime.
// const prompt = require("prompt-sync")();
// const a = prompt("enter value of a :");
// const isPrime = a => {
//     if(a <=1 ) return "number is not prime" ;
//     for(let i =2 ; i <= Math.sqrt(a) ; i++ ) {
//         if(a % i ===0 ) return "number is not prime";
//     }
//     console.log("number is prime");
// }
// console.log(isPrime(a));

//----7). Convert a function that adds two numbers into a function expression and an arrow function.
// const prompt = require("prompt-sync")();
// const a = Number(prompt("enter value of a :"));
// const b = Number(prompt("enter value of b :"));
// const add = function(a,b) {
//     return a+b;
// };
// const addArrow = (a,b) => a+b ;
// console.log(add(a,b));
// console.log(addArrow(a,b));

//----8). Write an arrow function to compute the cube of a number.
// const prompt = require("prompt-sync")();
// const a = Number(prompt("enter value of a: "));
// const cube = a => {
//     console.log(a*a*a);
// }
// cube(a);

//----9). Create an arrow function that returns an object representing student details.
// const prompt = require("prompt-sync")();
// const name = prompt("enter student name: ");
// const age = Number(prompt("enter student age: "));
// const batch = prompt("enter batch: ");
// const student = (name, age, batch) => ({
//     name: name,
//     age: age,
//     batch: batch
// });
// console.log(name, age, batch);

//----10). Write code demonstrating the difference between this behavior in regular and arrow function.
//In regular function 
// const student = {
//   name: "Palvi",
//   greet: function () {
//     console.log(this.name);
//   }
// };

// student.greet();  

// In arrow function
// const obj = {
//     name: "Palvi", 
//     roll_no: "2200484",
//     batch: function() { console.log(this.name + " " + this.roll_no);
//     }
// };
// obj.batch();

//----20). create a closure based counter that remembers how many times it was called.-------
//function outer() {
//   let count =0 ;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// const countIs = outer();
// countIs();
// countIs();
// countIs();    


//----36). Fix a closure issue where loop index values are not correctly captured.
// for(let i = 0 ; i<=6 ; i++) {
//     setTimeout(function() {
//         console.log(i);}, 1000);
// }

