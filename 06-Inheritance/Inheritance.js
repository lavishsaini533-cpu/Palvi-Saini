// class Student {
//     constructor(id, name) {
//         this.id = id;
//         this.name = name;
//     }

//     display() {
//         console.log("ID:", this.id);
//         console.log("Name:", this.name);
//     }
// }

// class NewStudent extends Student {
//     constructor(id, name, course) {
//         super(id, name);  
//         this.course = course;
//     }

//     show() {
//         console.log("Course:", this.course);
//     }
// }
// let s1 = new NewStudent(10, "Palvi", "CSE");

// s1.display();
// s1.show();



//Multi-level
// class student {
//     constructor(name,id)
//     {
//         this.name=name;
//         this.id=id;
//     }
//     display()
//     {
//         console.log(this.name + " " + this.id);
//     }
// }

// class New_Student1 extends student {
//     branch="CSE";
//     constructor(name)
//     {
//     super(name);
//     }
// }

// class New_Student2 extends student {
//     rollno = "2200484";
//     constructor(name) {
//         super(name);
//     }
// }

// const obj =  new New_Student2("Palvi Saini");
// console.log(obj.branch);
// console.log(obj.rollno);
// console.log(obj.new);


//Hierarchical 
// class student {
//     constructor(name,id){
//         this.name=name;
//         this.id=id;
//     }
//     display() {
//         console.log("name:", this.name);
//         console.log("id:", this.id);
//     }
// }
// class New_Student1 extends student {
    
//     constructor(name,id, course)
//     {
//         super(name,id);
//         this.course=course;
//     }
//     showCourse()
//     {
//         console.log("course:", this.course);
    
//     }
// }

// class New_Student2 extends student {
//     constructor(name,id, subject)
//     {
//         super(name,id);
//         this.subject=subject;
//     }
//     showSubject()
//     {
//         console.log("subject:", this.subject);
    
//     }
// }


// const obj = new New_Student1("Palvi", 20, "CSE");
// console.log(obj.display());
// console.log(obj.showCourse());

// const obj2 = new New_Student2("palvi", 20 , "AI");
// console.log(obj2.display());
// console.log(obj2.showSubject());



//-------------- Super keyword --> 1). super() must be called before using this in a subclass constructor
//2). super only works inside: class contructors , class methods , object literal methods (not regularfunctions)
//3). you can't use super in non-inherited classes


// class Flower {
//     constructor(name) {
//         this.name=name;
//     }
//     display() {
//         console.log("name:", this.name);
//     }
// }

// class type extends Flower {
//     constructor(name, Color){
//         super(name);
//         this.Color=Color;
//         }
//         showColor(){
//             console.log("color:", this.Color);
//         }
// }

// const myFlower = new type("Rose", "Red");
// myFlower.display();
// myFlower.showColor();


//Using Object.setPrototypeOf
// const Person = {
//     greet(){
//         return "hii!!";

//     }
// };

// const student = {
//     greet() {
//        return super.greet() + "  my name is Palvi";
//     }
// };

// Object.setPrototypeOf(student,Person);
// console.log(student.greet());

