//1). Create a division calculator that handles ArithmeticException for divide-by-zero.
// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }


// function divide(a,b) {
//     if(b===0) {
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
//     console.log(error.message)
//     console.log(error.name);
// }



//2). Access array elements safely and catch ArrayIndexOutOfBoundsException.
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



//3). Convert a string to int and handle NumberFormatException
// function ConvertToInt(str) {
//     try {
//          let num = Number(str);
//     if(isNaN(num)) {
//         throw new Error("NumberFormatException");
//     }
//     else{
//         console.log("converted num:", num);
//     }

//     }

//     catch(error) {
//         console.log(error.message);
//     }
// }

// ConvertToInt("123");
// ConvertToInt("abc");



//4). Create a Custom InvalidAgeException and throw it from a person class constructor if age < 18.
// class InvalidAgeException extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "InvalidAgeException";
//     }
// }

// class Person {
//     constructor(age) {
//         try {
//             if (age < 18) {
//                 throw new InvalidAgeException("Age must be 18 or above");
//             }
//             this.age = age;
//             console.log("Person created with age:", age);
//         } catch (error) {
//             console.log(error.name + ": " + error.message);
//         }
//     }
// }

// new Person(20);
// new Person(15);




//5). create a student marks and grades system that throws InvalidMarksException if marks < 0 or > 100 and display grades otherwise.
// class InvalidMarksException extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "InvalidMarksException";
//     }
// }

// function getGrade(marks) {
//     try {
//         if (marks < 0 || marks > 100) {
//             throw new InvalidMarksException("Marks must be between 0 and 100");
//         }

//         if (marks >= 90) console.log("Grade: A");
//         else if (marks >= 75) console.log("Grade: B");
//         else if (marks >= 50) console.log("Grade: C");
//         else console.log("Grade: Fail");

//     } catch (error) {
//         console.log(error.name + ": " + error.message);
//     }
// }

// getGrade(85);
// getGrade(120); 



//6). create a bank withdrawal system that throws InsufficientBalanceException if withdrawal > balance.
// class InsufficientBalanceException extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "InsufficientBalanceException";
//     }
// }

// class BankAccount {
//     constructor(balance) {
//         this.balance = balance;
//     }

//     withdraw(amount) {
//         try {
//             if (amount > this.balance) {
//                 throw new InsufficientBalanceException("Withdrawal exceeds balance");
//             }

//             this.balance -= amount;
//             console.log("Withdrawal successful. Remaining balance:", this.balance);

//         } catch (error) {
//             console.log(error.name + ": " + error.message);
//         }
//     }
// }

// let account = new BankAccount(500);

// account.withdraw(200);
// account.withdraw(600);



//7). Create a course enrollment system where a student enrolls in a course and an exception if the course is full or the student is already enrolled.
// class CourseFullException extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "CourseFullException";
//     }
// }

// class AlreadyEnrolledException extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "AlreadyEnrolledException";
//     }
// }

// class Course {
//     constructor(name, capacity) {
//         this.name = name;
//         this.capacity = capacity;
//         this.students = [];
//     }

//     enroll(student) {
//         try {
//             if (this.students.includes(student)) {
//                 throw new AlreadyEnrolledException("Student already enrolled");
//             }

//             if (this.students.length >= this.capacity) {
//                 throw new CourseFullException("Course is full");
//             }

//             this.students.push(student);
//             console.log(student + " enrolled successfully");

//         } catch (error) {
//             console.log(error.name + ": " + error.message);
//         }
//     }
// }

// let course = new Course("JavaScript", 2);

// course.enroll("Palvi");
// course.enroll("Harpreet");
// course.enroll("Palvi");
// course.enroll("xyz");