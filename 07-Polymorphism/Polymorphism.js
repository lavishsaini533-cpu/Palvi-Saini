//Overridding ------------>
// class Bank  {
//     getRateOfInterest() {
//         return 0 ;
//     }
// }
// class SBI extends Bank {
//     getRateOfInterest()
//     {
//         return 5.7;
//     }
// }


// class HDFC extends Bank {
//     getRateOfInterest() {
//         return 8.5;
//     }
// }

// class PNB extends Bank {
//     getRateOfInterest()
//     {
//         return 3.8;
//     }
// }

// const bank1 = new SBI ();
// const bank2 = new HDFC();
// const bank3 = new PNB();

// console.log("ROI of SBI:" , bank1.getRateOfInterest());
// console.log("ROI of HDFC:" , bank2.getRateOfInterest());
// console.log("ROI of PNB:" , bank3.getRateOfInterest());



//Overloading ------------>
// class overloading {
//     sum(...args) {
//         if(args.length == 2) {
//             return args[0] + args[1];
//         }
//         else if(args.length == 3) {
//             return args[0] + args[1] + args[2];
//         }
//         else {
//             return 0;
//         }
//     }
// }

// let obj1 = new overloading();
// console.log(obj1.sum(10,20));
// console.log(obj1.sum(10,20,30));