//--1). for loop: Best when you know how many times you want to loop.
//--2). while loop: Runs as long as the condition is true.
//--3). do...while loop: Runs at least once, even if the condition is false.
                // let i = 10;
                // do {
                //     console.log(i);
                //     i++;
                // } while (i < 5);


//--4). for...of loop: Used to loop through arrays, strings, maps, etc.  //Print values
// const student =
// {
//     name:"palvi", 
//     age:"20"
// }
// for(let x of Object.values(student))  //Object.values() for printing values
// {
//     console.log(x)
// }


//--5). for...in loop: Used to loop through object properties.  //Print index values

// let arr =[10,20,30]
// for(let x in arr) {
//     console.log(x);
// }


//-----------------Object.keys() //Print the keys
// const student =
// {
//     name:"palvi", 
//     age:"20"
// }
// for(let x of Object.keys(student)) //Object.keys() for printing the keys
// {
//     console.log(x)
// }


//------------------------Object.values()  //Print both the keys and values
// const student =
// {
//     name:"palvi", 
//     age:"20"
// }
// for(let x of Object.entries(student)) //Object.entries() for printing both the keys and values
// {
//     console.log(x)
// }

//---------------------1). Print Even numbers - Print all even numbers between 1 and 50. -----------------
// for (let i = 1; i <= 50; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }
  

//-------------2). Sum of natural numbers - input n and calculate sum from 1 to n. -------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number: "));
// let sum = 0;
// for(let i=1; i <= n; i++) {
//     sum+= i;
// }
// console.log("Sum of natural numbers from 1 to n is:", sum);

//----------3). Factorial Calculator - input a number and print its factorial. ------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number: "));
// let factorial = 1 ;
// for(let i=1 ; i <= n ; i++) {
//     factorial *= i;
// }
// console.log("the factorial of the number is: ", factorial);

//-----------4). Fibonacci Series - input first n numbers of the fibonacci series. -------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a number: "));
// let a = 0;
// let b = 1 ;
// console.log("fibonacci series: ");

// for(let i=1; i <= n ; i++) {
//     console.log(a);
//     let next = a+b;
//     a=b;
//     b=next;
// }

//---------6). Reverse a number - Input a number and print its reverse-----------------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// let reverse = 0;
// while (num > 0) {
//   let digit = num % 10;
//   reverse = reverse * 10 + digit;
//   num = Math.floor(num / 10);
// }

// console.log("Reversed number is:", reverse);


