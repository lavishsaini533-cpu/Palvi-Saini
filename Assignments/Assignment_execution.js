//==========================================ASSIGNMENT 1 ============================================

//--------1). Declare variables using different keywords and display their values and types
// var a = 10;
// let b = "Hello";
// const c = true;

// console.log(a, typeof a);
// console.log(b, typeof b);
// console.log(c, typeof c);

//---2). Write a program to swap two numbers with and without using a third variable.
//With using a 3rd variable:
// let x = 5, y = 10;
// let temp = x;
// x = y;
// y = temp;
// console.log(x, y);

//without using a 3rd variable:
// let x = 5, y = 10;
// x = x + y;
// y = x - y;
// x = x - y;
// console.log(x, y);


//----3). check whether a number is even or odd
// const prompt = require("prompt-sync")();

// let n = Number(prompt("Enter a number: "));

// if (n % 2 === 0)
//   console.log("Even");
// else
//   console.log("Odd");



//-----4). Compare two values using both loose and strict equality and print the results.
// const prompt = require("prompt-sync")();
// let a = prompt("Enter value: ");
// let b = Number(a);

// console.log(a == b);
// console.log(a === b);

//------5). Demonstrate implicit type conversion by performing arithmetic between strings and numbers.
// const prompt = require("prompt-sync")();

// let result1 = "10" + 5;
// let result2 = "10" - 5;

// console.log(result1);
// console.log(result2);


//-----6). Convert a string input into number, boolean, and string types explicitly and print the results.
// const prompt = require("prompt-sync")();

// let str = prompt("Enter a number as string: ");

// console.log(Number(str));
// console.log(Boolean(str));
// console.log(String(100));


//-----7). 
// const prompt = require("prompt-sync")();

// let a = Number(prompt("Enter first number: "));
// let b = Number(prompt("Enter second number: "));
// let c = Number(prompt("Enter third number: "));

// console.log(Math.max(a, b, c));

//------8). 
// const prompt = require("prompt-sync")();
// const a = Number(prompt("enter value of a :"));
// const b = Number(prompt("enter value of b :"));
// const c = Number(prompt("enter value of c :"));
// const d = Number(prompt("enter value of d :"));
// const e = Number(prompt("enter value of e: "));


// let result =  a+ b * c - d / e;
// console.log(result);


//--------9). 
// const prompt = require("prompt-sync")();
// let a = Number(prompt("enter value of a: "));
// let b = Number(prompt("enter value of b : "));
// console.log(++a);

// console.log(b++);
// console.log(b);


//----------10). const prompt = require("prompt-sync")();
// const prompt = require("prompt-sync")();
// let a = Number(prompt("Enter value of a : "));

// a += 5;
// a -= 3;
// a *= 2;
// a /= 4;

// console.log(a); 


//----------11). 
// const prompt = require("prompt-sync")();

// let r = Number(prompt("Enter radius: "));
// let area = Math.PI * r * r;

// console.log(area);


//----------12).
// const prompt = require("prompt-sync")();

// let n = Number(prompt("Enter number: "));

// if (n >= 10 && n <= 20)
//   console.log("Within range");
// else
//   console.log("Out of range");


//-----------13). 

// const prompt = require("prompt-sync")();

// let a = prompt("Enter value of a (true/false): ").toLowerCase() === "true";
// let b = prompt("Enter value of b (true/false): ").toLowerCase() === "true";

// console.log("a && b =", a && b);
// console.log("a || b =", a || b);
// console.log("!a =", !a);


//-----------------14). -----------
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(0 == null);

//------------------15). ---------
// const user = { name: "Alex", age: 20 };
// user.age = 21;

// console.log(user);


//--------------16). 
// const prompt = require("prompt-sync")();
// let a = Number(prompt("enter value of a: "));
// let result = a / 0;
// console.log(result);
// console.log(typeof result);


//-------------------17).
// console.log(typeof 10);
// console.log(typeof "hello");
// console.log(typeof []);
// console.log(typeof null);

//----------------18). 
// const prompt = require("prompt-sync")();

// let age = Number(prompt("Enter age: "));
// let hasID = true;

// if (age >= 18 && hasID)
//   console.log("Eligible");
// else
//   console.log("Not eligible");

//---------20). 
// const prompt = require("prompt-sync")();
// let basic = Number(prompt("Enter basic salary: "));
// let houseRentAllowance = basic * 0.2;
// let dearnessAllowance = basic * 0.1;
// let grossSalary = basic + houseRentAllowance + dearnessAllowance;
// console.log(grossSalary);




//=========================================ASSIGNMENT 2 ===============================================

//------------1). 
// const prompt = require("prompt-sync")();

// let num = Number(prompt("Enter a number: "));

// if (num > 0) {
//     console.log("Number is Positive");
// } else if (num < 0) {
//     console.log("Number is Negative");
// } else {
//     console.log("Number is Zero");
// }


//----------3). 
// const prompt = require("prompt-sync")();
// let a = Number(prompt("Enter first number: "));
// let b = Number(prompt("Enter second number: "));
// let c = Number(prompt("Enter third number: "));
// if ((a > b && a < c) || (a > c && a < b)) {
//     console.log("Second Largest:", a);
// } else if ((b > a && b < c) || (b > c && b < a)) {
//     console.log("Second Largest:", b);
// } else {
//     console.log("Second Largest:", c);
// }


//------4). 
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i);
//     }
// }

//------------5). 
// const prompt = require("prompt-sync")();
// let year = Number(prompt("Enter a year: "));

// if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }



//--------8). 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter value of N: "));
// let sum = 0;
// for (let i = 2; i <= n; i += 2) {
//     sum += i;
// }
// console.log("Sum of even numbers:", sum);


//------------------9). 
// const prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a number: ")); 
// let reverse = 0;
// while (num > 0) {
//     reverse = reverse * 10 + (num % 10);
//     num = Math.floor(num / 10);
// }
// console.log("Reversed Number:", reverse);

//------------10). 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number of terms: "));
// let a = 0, b = 1;

// for (let i = 0; i < n; i++) {
//     console.log(a);
//     let next = a + b;
//     a = b;
//     b = next;
// }


//------11). 
// const prompt = require("prompt-sync")();
// let num;

// do {
//     num = Number(prompt("Enter a number between 1 and 10: "));
// } while (num < 1 || num > 10);

// console.log("Valid Number");


//--------12).
// const prompt = require("prompt-sync")();
// let x = Number(prompt("Enter first number: "));
// let y = Number(prompt("Enter second number: "));

// console.log("1. Addition");
// console.log("2. Subtraction");
// console.log("3. Multiplication");
// console.log("4. Division");

// let choice = Number(prompt("Enter your choice: "));

// switch (choice) {
//     case 1:
//         console.log("Result:", x + y);
//         break;
//     case 2:
//         console.log("Result:", x - y);
//         break;
//     case 3:
//         console.log("Result:", x * y);
//         break;
//     case 4:
//         console.log("Result:", x / y);
//         break;
//     default:
//         console.log("Invalid Choice");
// }


//------------13).
// const prompt = require("prompt-sync")();
// let rows = Number(prompt("Enter number of rows: "));

// for (let i = 1; i <= rows; i++) {
//     console.log("*".repeat(i));
// }


//------------14).
// const prompt = require("prompt-sync")();
// let text = prompt("Enter a string: ").toLowerCase();
// let vowels = 0, consonants = 0;

// for (let ch of text) {
//     if (ch >= 'a' && ch <= 'z') {
//         if ("aeiou".includes(ch)) {
//             vowels++;
//         } else {
//             consonants++;
//         }
//     }
// }

// console.log("Vowels:", vowels);
// console.log("Consonants:", consonants);



//-----------15).
// const prompt = require("prompt-sync")();
// const correctUser = "admin";
// const correctPass = "1234";
// let attempts = 3;

// while (attempts > 0) {
//     let user = prompt("Enter username: ");
//     let pass = prompt("Enter password: ");

//     if (user === correctUser && pass === correctPass) {
//         console.log("Login Successful");
//         break;
//     } else {
//         attempts--;
//         console.log("Incorrect credentials. Attempts left:", attempts);
//     }
// }

// if (attempts === 0) {
//     console.log("Account Locked");
// }




//===================================== Assignment 8 ========================================================
//1 ). 1. Create a constructor function BankAccount with properties accountNo and balance.
// function BankAccount(accountNo, balance) {
//     this.accountNo = accountNo;
//     this.balance = balance;
// }

// let acc = new BankAccount(101, 5000);
// console.log(acc);


//2. Add methods on BankAccount.prototype:
// class BankAccount {
// constructor(accountNo, balance) {
//     this.accountNo=accountNo;
//     this.balance=balance;
// }
// }
// BankAccount.prototype.bankName="SBI"
// BankAccount.prototype.display = function() 
// {
//     console.log(this.accountNo, this.balance, this.bankName);
// }
// bank1obj = new BankAccount(5465165, 561);
// bank1obj.display();

// bank2obj = new BankAccount(8756454, 100);
// bank2obj.display();

// 3. deposit(amount) → adds to balance
// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo = accountNo;
//         this.balance = balance;
//     }
// }

// BankAccount.prototype.deposit = function(amount) {
//     this.balance += amount;
//     console.log("Deposited:", amount);
// };

// BankAccount.prototype.display = function() {
//     console.log("Account No:", this.accountNo, "Balance:", this.balance);
// };

// let bank1obj = new BankAccount(5465165, 561);
// bank1obj.deposit(100);
// bank1obj.display();

// let bank2obj = new BankAccount(8756454, 100);
// bank2obj.deposit(50);
// bank2obj.display();

// // 4. withdraw(amount) → subtracts from balance
// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo = accountNo;
//         this.balance = balance;
//     }
// }

// BankAccount.prototype.withdraw = function(amount) {
//     this.balance -= amount;
//     console.log("Withdrawn:", amount);
// };

// BankAccount.prototype.display = function() {
//     console.log("Account No 1:", this.accountNo, "Balance:", this.balance);
// };

// BankAccount.prototype.show = function() {
//     console.log("Account No 2:", this.accountNo, "Balance:", this.balance);
// };

// let bank1obj = new BankAccount(5465165, 561);
// bank1obj.withdraw(100);
// bank1obj.display();

// let bank2obj = new BankAccount(8756454, 100);
// bank2obj.withdraw(50);
// bank2obj.show();

// 5. Throw an error if withdraw(amount) is greater than the balance. Use try-catch when calling it.
// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo=accountNo;
//         this.balance=balance;
//     }
// }

// BankAccount.prototype.withdraw = function(amount) {
//     if (amount > this.balance) {
//         throw new Error("Insufficient balance");
//     }
//     this.balance -= amount;
//     console.log("Withdrawn:", amount);
// };

// let acc = new BankAccount(101, 2000);

// try {
//     acc.withdraw(3000);
// } catch (error) {
//     console.log(error.message);
// }

// 6. Create a CustomError class that extends Error for handling insufficient funds.
// class CustomError extends Error {
//     constructor(message) {
//         super(message);
//         this.name="CustomError";
//     }
// }

// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo = accountNo;
//         this.balance = balance;
//     }
// } 

//  function validatefunds(withdraw, balance) {
//     if(withdraw > balance) {
//         throw new CustomError("Insufficient funds");
//     }
//     return balance -= withdraw;
//  }

//  try {
//     console.log(validatefunds(2000, 1000));
//  }
//  catch (error)
//  {
//     if(error instanceof CustomError) {
//         console.log("custom error:", error.message);
//     }
//     else {
//         console.log("unknown error:", error.message);
//     }
//  }


// // 7. Create 2 accounts and perform deposits and withdrawals. Catch errors and display messages.
// class CustomError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "CustomError";
//     }
// }

// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo = accountNo;
//         this.balance = balance;
//     }

//     deposit(amount) {
//         this.balance += amount;
//         console.log("Deposited:", amount);
//     }

//     withdraw(amount) {
//         if (amount > this.balance) {
//             throw new CustomError("Insufficient Funds");
//         }
//         this.balance -= amount;
//         console.log("Withdrawn:", amount);
//     }

//     display() {
//         console.log("Account No 1:", this.accountNo, "Balance:", this.balance);
//     }

//     show() {
//         console.log("Account No 2:", this.accountNo, "Balance:", this.balance);
//     }
// }

// let bank1 = new BankAccount(101, 5000);
// let bank2 = new BankAccount(102, 2000);

// try {
//     bank1.display();
//     bank1.deposit(1000);
//     bank1.withdraw(2000);
//     bank1.display();


//     bank2.show();
//     bank2.deposit(500);
//     bank2.withdraw(3000); 
//     bank2.show();

// } catch (error) {
//     console.log("Error:", error.message);
// }

// // 8. Extend the prototype with a method displayBalance() to show the current balance
// class BankAccount {
//     constructor(accountNo, balance) {
//         this.accountNo = accountNo;
//         this.balance = balance;
//     }
// }

// BankAccount.prototype.deposit = function(amount) {
//     this.balance += amount;
//     console.log("Deposited:", amount);
// };

// BankAccount.prototype.withdraw = function(amount) {
//     if (amount > this.balance) {
//         console.log("Insufficient funds");
//     } else {
//         this.balance -= amount;
//         console.log("Withdrawn:", amount);
//     }
// };

// BankAccount.prototype.displayBalance = function() {
//     console.log("Account No:", this.accountNo);
//     console.log("Current Balance:", this.balance);
// };


// let acc1 = new BankAccount(101, 500);
// console.log("account number:", acc1.accountNo, "balance:",acc1.balance);

// acc1.deposit(200);
// acc1.withdraw(100);
// acc1.displayBalance();




//============================================= ASSIGNMENT 7 ========================================
// Question 1 - Create a base class Person with properties name and age and a method displayInfo().
// Answer - 
// class Person {
//     constructor(name,age) {
//         this.name=name;
//         this.age=age;
//     }

//     displayInfo() {
//         return this.name + " - " + this.age;
//     }
// }

// let p1= new Person("PALVI", 20);
// console.log("INFO:", p1.displayInfo());


// Question 2 - Create a subclass Student that extends Person and adds a property rollno. Use super to call the base class constructor.
// class Person {
//     constructor(name, age) {
//         this.name=name;
//         this.age=age;
//     }
// }

// class Student extends Person {
//     constructor(name,age,rollno) {
//         super(name,age);
//         this.rollno=rollno;
//     }
    
//     displayInfo(){
//         console.log("name:", this.name);
//         console.log("age:", this.age);
//         console.log("roll no:", this.rollno);
//     }
// }

// let s1 = new Student("PALVI", 20, 2200484);
// s1.displayInfo();


// Question 3 - Add a static method greet() that prints a welcome message.
// class Person {
//     constructor(name,age) {
//         this.name=name;
//         this.age=age;
//     }

//     static greet() {
//         console.log("welcome to this Person's class");
//     }
// }

// Person.greet();


// Question 4 -  Add another subclass Teacher that extends Person and adds subject property. Use super.displayInfo() to show base info.
// class Person {
//     constructor(name,age) {
//         this.name=name;
//         this.age=age;
//     }

//     displayPerson() {
//         console.log("name:", this.name);
//         console.log("age:", this.age);
//     }
// }

// class Teacher extends Person {
//     constructor(name,age,subject) {
//         super(name,age);
//         this.subject=subject;
//     }

//     displayTeacher() {
//         super.displayPerson();
//         console.log("Subject:", this.subject);
//     }
// }

// let t1 = new Teacher("PALVI", 20, "ML");
// t1.displayTeacher();



// Question 5 - Create 3 students and 2 teachers, and call their methods.
// Answer -
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     displayInfo() {
//         console.log("Name:", this.name, "Age:", this.age);
//     }
// }

// class Student extends Person {
//     constructor(name, age, rollNo) {
//         super(name, age);
//         this.rollNo = rollNo;
//     }

//     show() {
//         super.displayInfo();
//         console.log("Roll No:", this.rollNo);
//     }
// }

// class Teacher extends Person {
//     constructor(name, age, subject) {
//         super(name, age);
//         this.subject = subject;
//     }

//     show() {
//         super.displayInfo();
//         console.log("Subject:", this.subject);
//     }
// }

// let s1 = new Student("Palvi",20,101);
// let s2 = new Student("xyz",22,102);
// let s3 = new Student("Aman",21,103);

// let t1 = new Teacher("Mr Sharma",40,"Math");
// let t2 = new Teacher("Mrs Gupta",38,"Computer");

// s1.show();
// s2.show();
// s3.show();

// t1.show();
// t2.show();



// Question 6 -  Call the static method from the class without creating an object.
// Answer - 
// class Person {
//     static greet() {
//         console.log("Welcome Everyone!");
//     }
// }

// Person.greet();




//=========================================== ASSIGNMENT 9 ======================================

// Question 1 - Create a function that returns a Promise resolving after 2 seconds with a message "Hello
// World". Use async/await to print it.
// Answer - 
// function helloPromise() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Hello World");
//         }, 2000);
//     });
// }

// async function run() {
//     const message = await helloPromise();
//     console.log(message);
// }

// run();



// Question 2 - Fetch data from a public API (e.g., https://jsonplaceholder.typicode.com/posts) using fetch()
// and handle it with async/await.
// Answer - 
// async function fetchPosts() {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.log("Error:", error);
//     }
// }

// fetchPosts();



// Question 3 - Create a Promise that randomly resolves or rejects. Use try...catch with async/await to
// handle success and error.
// Answer - 
// function randomPromise() {
//     return new Promise((resolve, reject) => {
//         const random = Math.random();

//         if (random > 0.5) {
//             resolve("Success!");
//         } else {
//             reject("Error occurred!");
//         }
//     });
// }

// async function testRandom() {
//     try {
//         const result = await randomPromise();
//         console.log(result);
//     } catch (error) {
//         console.log(error);
//     }
// }

// testRandom();


// Question 4 - Implement a delayed addition function that returns a Promise adding two numbers after 3
// seconds. Await its result and print it.
// Answer - 
// function delayedAddition(a, b) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(a + b);
//         }, 3000);
//     });
// }

// async function run() {
//     const result = await delayedAddition(5, 10);
//     console.log("Result:", result);
// }

// run();



// Question 5 - Make two API calls sequentially using async/await and print the results.
// Answer - 
// async function sequentialCalls() {
//     const res1 = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//     const data1 = await res1.json();
//     console.log("Post 1:", data1);

//     const res2 = await fetch("https://jsonplaceholder.typicode.com/posts/2");
//     const data2 = await res2.json();
//     console.log("Post 2:", data2);
// }

// sequentialCalls();


// Question 6 - Make the same two API calls in parallel using Promise.all() and await the results.
// Answer -
// async function parallelCalls() {
//     const urls = [
//         "https://jsonplaceholder.typicode.com/posts/1",
//         "https://jsonplaceholder.typicode.com/posts/2"
//     ];

//     const responses = await Promise.all(urls.map(url => fetch(url)));
//     const data = await Promise.all(responses.map(res => res.json()));

//     console.log(data);
// }

// parallelCalls();



// Question 7 - Create a function that reads multiple URLs (can use fetch) and handles errors individually
// using try...catch.
// Answer - 
// async function fetchMultiple() {
//     const urls = [
//         "https://jsonplaceholder.typicode.com/posts/1",
//         "https://jsonplaceholder.typicode.com/posts/2",
//         "https://jsonplaceholder.typicode.com/posts/invalid"
//     ];

//     for (let url of urls) {
//         try {
//             const res = await fetch(url);
//             const data = await res.json();
//             console.log(data);
//         } catch (error) {
//             console.log("Error fetching:", url);
//         }
//     }
// }

// fetchMultiple();


// Question 8 - Create a countdown timer using async/await and setTimeout wrapped in a Promise.
// Answer - 
// function wait(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
// }

// async function countdown() {
//     for (let i = 5; i >= 1; i--) {
//         console.log(i);
//         await wait(1000);
//     }
//     console.log("Time's up!");
// }

// countdown();




// Question 9 - Simulate a user login system where a Promise resolves if username and password match and
// rejects if not. Handle it using async/await.
// Answer - 
// function login(username, password) {
//     return new Promise((resolve, reject) => {
//         if (username === "admin" && password === "1234") {
//             resolve("Login Successful");
//         } else {
//             reject("Invalid Credentials");
//         }
//     });
// }

// async function checkLogin() {
//     try {
//         const result = await login("admin", "1234");
//         console.log(result);
//     } catch (error) {
//         console.log(error);
//     }
// }

// checkLogin();



// Question 10 - Chain multiple async functions (like getUser(), getPosts(userId), getComments(postId))
// using async/await.
// Answer -
// function getUser() {
//     return Promise.resolve({ id: 1, name: "Palvi" });
// }

// function getPosts(userId) {
//     return Promise.resolve([{ id: 1, userId: userId }]);
// }

// function getComments(postId) {
//     return Promise.resolve([{ id: 2, postId: postId }]);
// }

// async function run() {
//     const user = await getUser();
//     console.log(user);

//     const posts = await getPosts(user.id);
//     console.log(posts);

//     const comments = await getComments(posts[0].id);
//     console.log(comments);
// }

// run();



// Question 11 - Implement a retry mechanism: if a Promise fails, retry up to 3 times using async/await.
// Answer -
// async function retryPromise(fn, retries = 3) {
//     for (let i = 0; i < retries; i++) {
//         try {
//             return await fn();
//         } catch (error) {
//             if (i === retries - 1) throw error;
//         }
//     }
// }

// function unstableTask() {
//     return new Promise((resolve, reject) => {
//         Math.random() > 0.5 ? resolve("Success") : reject("Failed");
//     });
// }

// retryPromise(unstableTask)
//     .then(console.log)
//     .catch(console.log);


// Question 12 - Use Promise.race() with two Promises: one resolves and one rejects, and handle whichever
// completes first.
// Answer - 
// const promise1 = new Promise((resolve) =>
//     setTimeout(() => resolve("Resolved First"), 3000)
// );

// const promise2 = new Promise((_, reject) =>
//     setTimeout(() => reject("Rejected First"), 2000)
// );

// Promise.race([promise1, promise2])
//     .then(result => console.log(result))
//     .catch(error => console.log(error));


// Question 13 - Read multiple files asynchronously (simulate with Promises and setTimeout) and log their
// contents using async/await.
// Answer - 
// function readFile(name, time) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(`Contents of ${name}`);
//         }, time);
//     });
// }

// async function readFiles() {
//     const file1 = await readFile("file1.txt", 1000);
//     console.log(file1);

//     const file2 = await readFile("file2.txt", 2000);
//     console.log(file2);

//     const file3 = await readFile("file3.txt", 1500);
//     console.log(file3);
// }

// readFiles();