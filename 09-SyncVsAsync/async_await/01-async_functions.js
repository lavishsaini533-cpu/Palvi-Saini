//Async functions 
//example 1 -- returning a normal value
// async function test() {
//     return "hello";
// }

// let result = test();
// console.log(result);

//example 2 -- Using .then()
// async function test() {
//     return "hello";
// }

// test().then((data) => {
//     console.log(data);
// });


//example 4 --- returning a promise inside async
// const pro = new Promise((resolve,reject) => {
//     let success = false
//     if(success) {
//         resolve("JS")
//     }
//     else {
//         reject("error")
//     }
// })

// async function getData() {
//     return pro;
// }

// getData()
// .then((Data) => {
//     console.log(Data)
// })
// .catch((err) => {
//     console.log((err))
// });

