//    1). Create a class named student 
class student {
    id;
    name;
    display()
    {
        console.log(this.id," ",this.name)
    }
}
// let obj1 = new student();
// obj1.id=1;
// obj1.name="Palvi";
// obj1.display();

// let obj2 = new student();
// obj2.id = 2;
// obj2.name="Palvi Saini";
// obj2.display()

//new keyword is used to allocate the memory
//obj contains the reference of the object
//student is constructor of type default


//   2). Using constructor
// class student {
// constructor()
//     {
//         this.id=100;
//         this.name="Palvi"
//     }
//     display()
//     {
//         console.log(this.id + " " + this.name)
//     }
// }
// let obj = new student();
// obj.display();


//     3). Passing Parameters
// class student {
// constructor(id,name)
//     {
//         this.id=id;
//         this.name=name
//     }
//     display()
//     {
//         console.log(this.id + " " + this.name)
//     }
// }
// let obj = new student(101,"Palvi Saini");
// obj.display();


//          4). Static keyword
//directly acccess static variables and methods
//we can access non static variables and methods
//object creation is not required
//static method can access non static







