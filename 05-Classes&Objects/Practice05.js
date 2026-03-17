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




//3). Create a Student class with name , rollno, and marks[] with methods calculateTotal(), calculateAverage(), and displayGrade().
// class Student {
//     constructor(name, rollno, marks) {
//         this.name=name;
//         this.rollno=rollno;
//         this.marks=marks;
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


// let s1 = new Student ("PALVI SAINI", 2200484, [88,98,86]);

// console.log("Name:", s1.name);
// console.log("roll no:", s1.rollno);
// console.log("Total marks:", s1.calculateTotal());
// console.log("Average:", s1.calculateAverage());
// s1.displayGrade();



//4). Create an employee class with name, id, and basicSalary, and calculate HRA, DA, and net salary using methods.
// class Employee {
//     constructor(name, id, basicSalary) {
//         this.name=name;
//         this.id=id;
//         this.basicSalary=basicSalary;
//     }

//     calculateHRA() {
//         return this.basicSalary * 0.2 ;
//     }

//     calculateDA() {
//         return this.basicSalary * 0.1 ;
//     }

//     netSalary() {
//         return this.basicSalary + this.calculateHRA() + this.calculateDA();
//     }
// }


// let emp1 = new Employee("PALVI", 54, 20000);

// console.log("NET SALARY:", emp1.netSalary());



//5). Create a Car class with model and rentPerDay, and a rental class to calculate total rent for a number of days.
