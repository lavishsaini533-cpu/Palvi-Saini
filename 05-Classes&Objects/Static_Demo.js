//          4). Static keyword
//directly acccess static variables and methods
//we can access non static variables and methods
//object creation is not required
//static method can access non static

class staticdemo
{
    static a =10
    b=20;
    static m1()
    {
        console.log(this.a)
    }
    m2()
    {
        console.log("this is not a static method");
    }
}

console.log(staticdemo.a);