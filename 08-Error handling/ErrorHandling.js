//error handling allows your program to :
//1). prevent crashes
//2). handle unexpected situations
//3). provide meaningful error messages
//4). maintain application stability 

//Basic syntax of try/catch/finally -------------->
// try {
//     //code that may cause the error
// }

// catch(error) {
//     //code to handle the error
// }

// finally{
//     //code that always run
// }



//1). Basic try and catch program ------------->
// console.log("program started");

// try {
//     console.log("inside try block");
//     console.log(x);
//     console.log("error occured");
// }
// catch(error) {
//     console.log("error catched");
//     console.log("error name:", error.name);
//     console.log("error message:", error.message);
// }

// console.log("program ended");


// try/catch/finally ------------------->

// function testFinally() {
//     try {
//         console.log("inside try block");
//         return "returning from try";
//     }
//     catch(error) {
//         console.log("inside catch block");
//     }

//     finally{
//         console.log("inside finally block (always executes)");
//     }
// }

// let result = testFinally();
// console.log("result:", result);


//2).Throwing custom expressions -------------->string, number, boolean, object
// function checkAge(age) {
//     if(age<18) {
//         throw new Error ("age must be 18 or above")
//     }
//     return "Access Granted";
// }

// try {
//     let result = checkAge(15);
//     console.log(result);
// }

// catch(error) {
//     console.log("custom error caught");
//     console.log(error.message);
// }


//3). Custom error class  ------------------------->
// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name="validationError";
//     }
// }
//  function validateEmail(email) {
//     if(!email.includes("@")) {
//         throw new ValidationError("Invalid email format");
//     }
//     return "Valid email";
//  }

//  try {
//     console.log(validateEmail("abc.com"));
//  }
//  catch (error)
//  {
//     if(error instanceof ValidationError) {
//         console.log("validation error:", error.message);
//     }
//     else {
//         console.log("unknown error:", error.message);
//     }
//  }

// custom error class for username and password
// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "Validation Error";
//     }
// }
//  function validateUserName(username) {
//     if(!username.includes("David")) {
//         throw new ValidationError("Invalid username");
//     }
//     return "Valid username";
//  }

//  try {
//     console.log(validateUserName("Palvi"));
//  }
//  catch (error)
//  {
//     if(error instanceof ValidationError) {
//         console.log("validation error:", error.message);
//     }
//     else {
//         console.log("unknown error:", error.message);
//     }
//  }

//  function validatePassword(password) {
//     if(!password.includes("123")) {
//         throw new ValidationError("Invalid Password");
//     }
//     return "Valid Password";
//  }

//  try {
//     console.log(validatePassword("123"));
//  }
//  catch (error)
//  {
//     if(error instanceof ValidationError) {
//         console.log("validation error:", error.message);
//     }
//     else {
//         console.log("unknown error:", error.message);
//     }
//  }

// Types of errors  --------------------> 
//1). ReferenceError
//2). TypeError
//3). SyntaxError
//4). RangeError


// When to use try/catch ----------->
//1). Parsing json
//2). API calls
//3). database calls
//4). file operations
//5). User input validation


// Do not Use for   ------------->
//1). normal flow control
//2). replacing if/else
 

// Commom mistakes ----------------->
// 1). throwning strings instead of objects
// 2). using try/catch for validation logic unnecessarily
// 3). Forgetting finally runs always
// 4). not re-throwning error when required


//custom exception for withdraw or deposit ... after withdraw if balance<500 the  throw error.
// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }

// function validateWithdraw(balance, amount) {
//     balance = Number(balance);
//     amount = Number(amount);

//     if (amount > balance) {
//         throw new ValidationError("Insufficient balance");
//     }

//     return balance - amount;
// }

// function validateDeposit(balance, deposit) {
//     balance = Number(balance);
//     deposit = Number(deposit);

    // if (deposit <= 0) {
    //     throw new ValidationError("Please enter a valid deposit amount");
    // }

    // return balance + deposit;
// }

// try {
//     let balance = 45;

//     balance = validateWithdraw(balance, 50);
//     console.log("Balance after withdrawal:", balance);

//     balance = validateDeposit(balance, -6);
//     console.log("Balance after deposit:", balance);

// } catch (error) {
//     if (error instanceof ValidationError) {
//         console.log("Validation error:", error.message);
//     } else {
//         console.log("Unknown error:", error.message);
//     }
// }



//==========================================================================================================
//DEBUGGING------------------->
//it is the process of :
//1). identifying errors
//2). understanding why they occurs
//3). fixing them
//4). verifying correct behavior

//wriiting code is easy but,  finding why it fails is debugging.

// methods for debugging
//1). console.log()
//2). console.error()   --> used to log errors (red color in browser/terminal).   (console.log("this is error"))
//3). console.warn()   --> used for warnings    (console.log("this is warning"))
//4). console.table()   --> show the results in tabular form


//debugger  ---> used when you want to pause your code for few seconds.

//console.time()--> starts the loop time & console.timeEnd() --->loop end time

//break points --> a marker placed at line of code to stop the execution.



//-----Write a function divide(a, b) that: ---------------------------->
//a). Throws an error if b is 0
//b). Returns the division result otherwise
//c). Handle the error using try-catch

// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }


// function divide(a,b) {
//     if(b<=0) {
//         throw new ValidationError("Please enter the value of b that is greater than 0");
//     }
//     else {
//         return a/b;
//     }
// }

// try {
// let result = divide(15,0);
//     console.log(result);
// }

// catch(error) {
//     console.log("custom error caught");
//     console.log(error.message);
// }


//----------- Create a function getElement(arr, index):  --------------------------------->
//a). Throw error if index is out of range
//b). Throw error if arr is not an array
// function getElement(arr, index) {
//     if (!Array.isArray(arr)) {
//         throw new Error("Input must be an array");
//     }

//     if (index < 0 || index >= arr.length) {
//         throw new Error("Index out of range");
//     }

//     return arr[index];
// }

// try {
//     console.log(getElement("PALVI", 1));
// } 
// catch (error) {
//     console.log("Error:", error.message);
// }

