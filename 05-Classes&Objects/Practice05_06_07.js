//1). create a  BankAccount class with deposit(), withdraw(), and displayBalance(). Use multiple objects for different accounts.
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
//             console.log("Insufficient balance");
//         } else {
//             this.balance -= amount;
//             console.log("Withdrawn:", amount);
//         }
//     }

//     displayBalance() {
//         console.log("Account:", this.accountNo, "Balance:", this.balance);
//     }
// }

// let acc1 = new BankAccount(101, 1000);
// let acc2 = new BankAccount(102, 2000);

// acc1.deposit(500);
// acc1.withdraw(200);
// acc1.displayBalance();

// acc2.displayBalance();



//2). Create a Book class with title, author, and ISBN, and a Library class to add/remove books and display the catalog.
// class Book {
//     constructor(title, author, isbn) {
//         this.title = title;
//         this.author = author;
//         this.isbn = isbn;
//     }
// }

// class Library {
//     constructor() {
//         this.books = [];
//     }

//     addBook(book) {
//         this.books.push(book);
//     }

//     removeBook(isbn) {
//         this.books = this.books.filter(book => book.isbn !== isbn);
//     }

//     displayBooks() {
//         this.books.forEach(book => {
//             console.log(book.title, "-", book.author);
//         });
//     }
// }

// let lib = new Library();

// let b1 = new Book("JS Guide", "David", "111");
// let b2 = new Book("Python Basics", "John", "222");

// lib.addBook(b1);
// lib.addBook(b2);

// lib.displayBooks();



//3). Create a Student class with name, rollno, and marks[] with methods calculateTotal(), calculateAverage(), and displayGrade().
// class Student {
//     constructor(name, rollNo, marks) {
//         this.name = name;
//         this.rollNo = rollNo;
//         this.marks = marks;
//     }

//     calculateTotal() {
//         return this.marks.reduce((a, b) => a + b);
//     }

//     calculateAverage() {
//         return this.calculateTotal() / this.marks.length;
//     }

//     displayGrade() {
//         let avg = this.calculateAverage();

//         if (avg >= 90) console.log("Grade A");
//         else if (avg >= 75) console.log("Grade B");
//         else if (avg >= 50) console.log("Grade C");
//         else console.log("Fail");
//     }
// }

// let s1 = new Student("Palvi", 10, [80, 90, 85]);

// console.log("Total:", s1.calculateTotal());
// console.log("Average:", s1.calculateAverage());
// s1.displayGrade();



//4). Create an Employee class with name, id, and basicSalary, and calculate HRA, DA, and net salary using methods.
// class Employee {
//     constructor(name, id, basicSalary) {
//         this.name = name;
//         this.id = id;
//         this.basicSalary = basicSalary;
//     }

//     calculateHRA() {
//         return this.basicSalary * 0.2;
//     }

//     calculateDA() {
//         return this.basicSalary * 0.1;
//     }

//     netSalary() {
//         return this.basicSalary + this.calculateHRA() + this.calculateDA();
//     }
// }

// let emp = new Employee("Rahul", 1, 30000);

// console.log("Net Salary:", emp.netSalary());




//5). Create a Car class with model and rentPerDay, and a rental class to calculate total rent for a number of days.
// class Car {
//     constructor(model, rentPerDay) {
//         this.model = model;
//         this.rentPerDay = rentPerDay;
//     }
// }

// class Rental {
//     calculateRent(car, days) {
//         return car.rentPerDay * days;
//     }
// }

// let car1 = new Car("Swift", 1000);
// let rent = new Rental();

// console.log("Total Rent:", rent.calculateRent(car1, 5));




//6). Create a Shape base class and subclasses Circle, Rectangle, and Triangle, overriding calculateArea() in each subclass.
// class Shape {
//     calculateArea() {
//         console.log("Area calculation");
//     }
// }

// class Circle extends Shape {
//     constructor(radius) {
//         super();
//         this.radius = radius;
//     }

//     calculateArea() {
//         console.log("Circle Area:", Math.PI * this.radius * this.radius);
//     }
// }

// class Rectangle extends Shape {
//     constructor(length, width) {
//         super();
//         this.length = length;
//         this.width = width;
//     }

//     calculateArea() {
//         console.log("Rectangle Area:", this.length * this.width);
//     }
// }

// class Triangle extends Shape {
//     constructor(height, base) {
//         super();
//         this.height = height;
//         this.base = base;
//     }

//     calculateArea() {
//         console.log("Triangle Area:", (this.height * this.base)/2);
//     }
// }

// let c = new Circle(5);
// let r = new Rectangle(4, 6);
// let t = new Triangle(25,4);

// c.calculateArea();
// r.calculateArea();
// t.calculateArea();




//7). Create a Vehicle base class with subclasses Car and Bike, and implement Polymorphism.
// class Vehicle {
//     start() {
//         console.log("Vehicle started");
//     }
// }

// class Car extends Vehicle {
//     start() {
//         console.log("Car started");
//     }
// }

// class Bike extends Vehicle {
//     start() {
//         console.log("Bike started");
//     }
// }

// let v1 = new Car();
// let v2 = new Bike();

// v1.start();
// v2.start();



//8). Create an Employee base class with subclasses PermanentEmployee and ContractEmployee.
// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }
// }

// class PermanentEmployee extends Employee {
//     getSalary() {
//         console.log("Permanent Salary:", this.salary + 5000);
//     }
// }

// class ContractEmployee extends Employee {
//     getSalary() {
//         console.log("Contract Salary:", this.salary);
//     }
// }

// let e1 = new PermanentEmployee("Palvi", 30000);
// let e2 = new ContractEmployee("xyz", 20000);

// e1.getSalary();
// e2.getSalary();



//9). Create a Student class with private marks and a public setter that validates marks are 0-100.
// class Student {
//     #marks;

//     setMarks(m) {
//         if (m >= 0 && m <= 100) {
//             this.#marks = m;
//         } else {
//             console.log("Invalid marks");
//         }
//     }

//     getMarks() {
//         return this.#marks;
//     }
// }

// let st = new Student();

// st.setMarks(85);
// st.setMarks(120);
// console.log(st.getMarks());



//10). Create a BankAccount class with a private balance field and methods deposit() and withdraw() with validation.
// class BankAccount {
//     #balance;

//     constructor(balance) {
//         this.#balance = balance;
//     }

//     deposit(amount) {
//         if (amount > 0) {
//             this.#balance += amount;
//         }
//     }

//     withdraw(amount) {
//         if (amount <= this.#balance) {
//             this.#balance -= amount;
//         } else {
//             console.log("Insufficient balance");
//         }
//     }

//     displayBalance() {
//         console.log("Balance:", this.#balance);
//     }
// }

// let acc = new BankAccount(1000);

// acc.deposit(500);
// acc.withdraw(300);
// acc.displayBalance();