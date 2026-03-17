//Prototype is the mechanism by which javascript objects inherit properties and methods from other objects.
//every js object has an internal link to another object called its prototype
//when you access a property :
//a). js checks the object itself
//b). if not found -> check its prototype
//c). continues up the prototype chain

//example 1
// class Employee 
// {
//     constructor(eID, name)
//     {
//         this.eID=eID;
//         this.ename=name;
//     }
// }

// Employee.prototype.dep="CSE"
// Employee.prototype.sal=50000
// emp1obj = new Employee(101, "david");
// console.log(emp1obj.eID,emp1obj.ename,emp1obj.sal,emp1obj.dep)

// emp2obj = new Employee(101, "john");
// console.log(emp2obj.eID,emp2obj.ename,emp2obj.sal,emp2obj.dep)


//example 2: prototype using function
class Employee 
{
    constructor(eID, name)
    {
        this.eID=eID;
        this.ename=name;
    }
}

Employee.prototype