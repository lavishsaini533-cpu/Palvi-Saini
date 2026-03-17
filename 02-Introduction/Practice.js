//---------------------------------------CALCULATE SIMPLE INTEREST-------------------------------------

// function calculateSimpleInterest(P, R, T) {
//     let simpleInterest = (P*R*T) / 100;
//     return simpleInterest;
// }

// let result = calculateSimpleInterest(5000, 5, 2);
// console.log("Simple Interest is:", result);


//-------------------------------------------------------------------------------------------------
// let student = {
//   name: "Palvi",
//   age: 20
// };

// // Modify one property
// student.age = 21;
// console.log("After modifying age:", student);

// // Reassign the object
// student = {
//   name: "xyz",
//   age: 22
// };

// console.log("After reassigning object:", student);


//-------------------------------------------------------NaN------------------------------------------
// console.log(typeof NaN);            // "number"
// console.log(typeof (0 / 0));        // "number" 
// console.log(typeof Number("abc"));  // "number"


//-------------------------------------------------Pre-Increment----------------------------------------
// let a = 5;
// let x = ++a;
// console.log(a); // 6
// console.log(x); // 6


//--------------------------------------------------Post-increment----------------------------------------
// let b = 5;
// let y = b++;
// console.log(b); // 6
// console.log(y); // 5


//--------------------------------------------------comparison-------------------------------------------
// Import prompt-sync
// const prompt = require("prompt-sync")();

// // Take two values from the user
// let value1 = prompt("Enter first value: ");
// let value2 = Number(prompt("Enter second value: "));

// // Compare using ==
// console.log("Using == :", value1 == value2);

// // Compare using ===
// console.log("Using === :", value1 === value2);


//----------------------------------------------------Explicit type conversion----------------------------
// Import prompt-sync
// const prompt = require("prompt-sync")();

// // Take input from the user (input is a string)
// let input = prompt("Enter a number: ");

// // Explicit type conversion from string to number
// let num = Number(input);

// // Perform addition and multiplication
// let addition = num + 10;
// let multiplication = num * 5;

// // Display results
// console.log("Original input:", input);
// console.log("Type before conversion:", typeof input);
// console.log("Converted number:", num);
// console.log("Type after conversion:", typeof num);
// console.log("Addition result (num + 10):", addition);
// console.log("Multiplication result (num * 5):", multiplication);


//-----------------------------------------------------------------------------------------------------
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));
// let square = num * num;
// let cube = num * num * num;

// console.log("Number:", num);
// console.log("Square:", square);
// console.log("Cube:", cube);


//-------------------------------------------------------------------------------------------------------
// const prompt = require("prompt-sync")();
// let input = prompt("Enter a value: ");
// let num = Number(input);

// if (input === null) {
//   console.log("The value is null");
// } else if (input === undefined) {
//   console.log("The value is undefined");
// } else if (isNaN(num)) {
//   console.log("The value is NaN");
// } else {
//   console.log("The value is a valid number:", num);
// }


//---------------------------------------------------------------------------------------------------
// const prompt = require("prompt-sync")();
// let score = Number(prompt("enter score: "));

// if (score >= 90) {
//   console.log("Grade A");
// } else if (score >= 75) {
//   console.log("Grade B");
// } else if (score >= 50) {
//   console.log("Grade C");
// } else {
//   console.log("Fail");
// }


//-------------------------------------------NESTED-----------------------------------------------------
// const prompt = require("prompt-sync")();
// let username = prompt("enter username: ");
// let password = Number(prompt("enter password: "));
// if (username === "admin") {
//   if (password === "1234") {
//     console.log("Login successful");
//   } else {
//     console.log("Wrong password");
//   }
// }


//---------------------------------------------WHILE LOOP------------------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter value of n: "));
// let i= 1;
// while (i <= n) {
//   console.log(i);
//   i++;
// }






//================================ DATE = 10 - FEBRUARY - 2026 =========================================


//-------------------1). Prime number checker - Input a number and check if it is prime. ---------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a number: "));
// let isPrime = true; 
// if (n <= 1) {
//   isPrime = false;
// } else {
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }
// }
// console.log(isPrime ? "Prime Number" : "Not a Prime Number");


//-----------2). Multiplication table - Input a number and print its multiplication table upto 10.---
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: "));

// for(let i=1 ; i <= 10; i++)

// {
//     console.log(`${num}*${i} = ${num *i}`);

// }


//-------------3). Break on condition - print numbers 1 to 20, but stop when number equals 13---------------
// for (let i = 1; i <= 20; i++) {
//   if (i === 13) {
//     break;                              // break Stops the loop immediately and comes out of it.
//   }
//   console.log(i);
// }


//-------4). Skip certain numbers -Print numbers 1 to 15, skip multiples of 3 using continue. ---------
// for(let i = 1 ; i <= 15 ; i++) {
//     if(i % 3 === 0) {
//         continue;                  //continue Skips the current iteration and moves to the next loop cycle.
//     }
//     console.log(i);
// }



//----------------5). Sum of even numbers - input n and print the sum of all even numbers from 1 to n.
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number: "));
// let sum = 0;
// for(let i=1 ; i <= n ; i++) {
//     if(i%2===0) {
//         sum=sum+i ;
//     }
// }
// console.log("the sum of even numbers is: ", sum);


//---------------6). Print odd numbers in reverse - Print all odd numbers from 50 down to 1. ------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter value of n : "));
// for(let i=n ; i>=1 ; i--) {
//     if(i%2 !==0) {
//         console.log(i);
//     }
// }



//-----7). Count digits in a number - Input a number and print how many digits it contains. ------------
// const prompt = require("prompt-sync")();
// let num = prompt("Enter a number: ");
// console.log("Number of digits:", num.length);



// //-------------8). Check Armstrong Number - Input a number and check if it is an Armstrong number-----
// const prompt = require("prompt-sync")();
// const num = Number(prompt("Enter a number: "));
// function isArmstrong(num) {
//     let temp = num;
//     let digits = num.toString().length;
//     let sum = 0;
//     while (temp > 0) {
//         let remainder = temp % 10;
//         sum += Math.pow(remainder, digits);
//         temp = Math.floor(temp / 10);
//     }

//     if (sum === num) {
//         console.log(num + " is an Armstrong number");
//     } else {
//         console.log(num + " is not an Armstrong number");
//     }
// }

// isArmstrong(num);



//------9). GCD of 2 numbers - Input two numbers and print their Greatest Common Divisor---------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("enter value of a: "));
// let b = Number(prompt("Enter value of b: "));

// while(b  !== 0) {
//     let temp = b;
//     b = a % b;
//     a = temp;
// }
// console.log("GCD is: ", a);



//-----10). Display factors of a number - Input a number and print all of its factors. --------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a number: "));
// for( let i =1 ; i <= n ; i++) {
//     if( n %i ===0){
//         console.log(i);
//     }
// }



//---------------------------11). Swapping of 2 numbers using a 3rd variable -----------------------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("value of a before swapping: "));
// let b = Number(prompt("value of b before swapping: "));
// let temp;

// temp = a; 
// a = b;  
// b = temp;  

// console.log("value of a after swapping: ",a);
// console.log("value of b after swapping: ",b);



//------------------12). Swapping of two numbers without using  a third variable--------------------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("Value of a before swapping: "));
// let b = Number(prompt("value of b before swapping: "));
// a=a+b;
// b=a-b;
// a=a-b;
// console.log("value of a after swapping: ", a);
// console.log("value of b after swapping: ", b);


//=======================================DATE = 11- FEB- 2026 ===========================================


//--------------------------1). Print Right triangle using Star pattern----------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = 1; i <= n; i++) {
//   console.log("* ".repeat(i));
// }


//--------------------------2). Print Inverted right triangle using star pattern. -----------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = n; i >= 1; i--) {
//   console.log("* ".repeat(i));
// }


//----------------------------3). Print solid square using star pattern ------------------------------------------
//--Method 1:
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of stars in a row: "))
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < n; j++) {
//     row += "* ";
//   }
//   console.log(row);
// }

//--Method 2:
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n; j++) {
//         process.stdout.write("* ");
//     }
//     process.stdout.write("\n");
// }



//-----------------------------4). Print number triangle-------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter the number of rows: "));
// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += j;
//     }
//     console.log(row);
// }


//----------------------------5). Print inverted number triangle-------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter the number of rows: "));

// for (let i = n; i >= 1; i--) {
//     for (let j = 1; j <= i; j++) {
       
//         process.stdout.write(String(j));
//     }
//     process.stdout.write("\n");
// }


//-----------------------------6). Repeated number triangle-------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of rows: "));
// for(let i = 1 ; i <= n ; i++) {
//     for(let j =1 ; j <= i ; j++) {
//         process.stdout.write(i+ " ");
//     }
//     process.stdout.write("\n");
// }


//--------------------------------------7). Print floyd's triangle-----------------------------------
//--Method 1:
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of rows: "));
// let num = 1;
// for(let i = 1 ; i <= n ; i++) {
//     for(let j = 1 ; j <= i ; j++) {
//         process.stdout.write(num + " ");
//         num++;
//     }
//     process.stdout.write("\n");
// }

//--Method 2:
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of rows: "));
// let num = 1;
// for(let i = 1 ; i <= n ; i++) {
//     let row = "";
//     for(let j = 1 ; j <= i ; j++) {
//         row += num + "";               //row += num + ""  --> Converts num into a string and appends it to row
//         num++ ;                        //num++  --> Increments the number for the next position
//     }
//     console.log(row);
// }



//-------------------------------------8). Print binary pattern. ------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for(let i = 1 ; i <= n ; i++) {
//     let row = "" ;
//     for(let j = 1; j <= n ; j++) {
//         row += (j % 2) + " " ;

//     }
//     console.log(row);
// }


//-----------------------------------9). Print Pyramid pattern ----------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = 1; i <= n; i++) {
//   console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
// }


//-----------------------------------10). Print inverted pyramid pattern--------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = n; i >= 1; i--) {
//   console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
// }



//------------------------------------11). Print diamond pattern------------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of rows: "));

// for (let i = 1; i <= n; i++) {                  //upper half
//   let spaces = " ".repeat(n - i);
//   let stars = "*".repeat(2 * i - 1);
//   console.log(spaces + stars);
// }

// for (let i = n - 1; i >= 1; i--) {                  //lower half
//   let spaces = " ".repeat(n - i);
//   let stars = "*".repeat(2 * i - 1);
//   console.log(spaces + stars);
// }


//------------------------------------12). Print hollow square--------------------------------------------
//method 1 :
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number rows: "));
// for (let i = 1; i <= n; i++) {
//   if (i === 1 || i === n) {
//     console.log("* ".repeat(n));
//   } else {
//     console.log("*" + " ".repeat(2*n - 3) + "*");
//   }
// }

//method 2: 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of rows: "));
// for (let i = 1; i <= n; i++) {
//   let line = "";

//   for (let j = 1; j <= n; j++) {
//     if (i == 1 || i == n || j == 1 || j == n)
//       line += "* ";
//     else
//       line += "  ";
//   }

//   console.log(line);
// }


//--------------------------------13). Print hollow diamond. -------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of rows: "));
// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let s = 1; s <= n - i; s++) {
//         row += " ";
//     }

//     for (let j = 1; j <= 2 * i - 1; j++) {
//         if (j === 1 || j === 2 * i - 1) {
//             row += "*";
//         } else {
//             row += " ";
//         }
//     }

//     console.log(row);
// }

// for (let i = n - 1; i >= 1; i--) {
//     let row = "";

//     for (let s = 1; s <= n - i; s++) {
//         row += " ";
//     }

//     for (let j = 1; j <= 2 * i - 1; j++) {
//         if (j === 1 || j === 2 * i - 1) {
//             row += "*";
//         } else {
//             row += " ";
//         }
//     }

//     console.log(row);
// }



//-------------------------------------14. print hollow pyramid------------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of stars in each row: "));
// for (let i = 1; i <= n; i++) {
//   if (i === n) {
//     console.log("*".repeat(2 * n - 1));
//   } else {
//     console.log(
//       " ".repeat(n - i) + "*" + (i > 1 ? " ".repeat(2 * i - 3) + "*" : ""));
//   }
// }



//------------------------------------15). Print binary triangle ----------------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of stars in each row: "));
// for( let i = 1; i <= n ; i++) {
//     let row ="";
//     for (let j = 1; j <= i; j++){
//         row += ((i+j+1) % 2) + "" ;
    
//     }
//     console.log(row);
// }



//--------------------------------16). Print left pascal triangle---------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number of stars in each row: "));
// for (let i = 1; i <= n; i++) {
//   console.log("*".repeat(i));
// }

// for (let i = n - 1; i >= 1; i--) {
//   console.log("*".repeat(i));
// }






//================================= DATE = 12 - FEBRUARY - 2026 ========================================

//------------------------1). Function to add 2 numbers ------------------------------------------
// const prompt = require("prompt-sync")();
// let a = Number(prompt("enter value of a : "));
// let b = Number(prompt("enter value of b : "));
// function add(a, b) {
//   return a + b;
// }

// let result = add(a , b);
// console.log("Sum =", result);



//--------------------2). print even numbers ---------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter value of n: "));
// function sumOfEven(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// let result = sumOfEven(n);
// console.log( "sum of even numbers: ", result); 


//--------------------------3). check if number is prime or not ----------------------------------
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter value of n: "));
// function isPrime(n) {
//   if (n <= 1) {
//     return false;
//   }

//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//       return false;
//     }
//   }

//   return true;
// }

// if (isPrime(n)) {
//   console.log("Prime Number");
// } else {
//   console.log("Not a Prime Number");
// }



// //------------------4). check if a number is multiple of 3 or not. 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter value of n: "));
// function isMultiple(n) {

//   for (let i = 1; i <= n ; i++) {
//     if (n % 3 === 0) 

//   return true;
// }
// }
// if (isMultiple(n)) {
//   console.log("Multiple of 3 ");
// } else {
//   console.log("Not a Multiple of 3");
// }


