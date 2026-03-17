//replace callback with promise ---------------------------------->
// function getUser() {
    // return new Promise((resolve, reject) => {
    //     setTimeout( () => {
    //         resolve("user data");
    //     },1000);
    // });
// }
// console.log("before");
// console.log(getUser());
// console.log("after");


// let promise = new Promise((resolve, reject) => {
//         setTimeout( () => {
//             resolve("user data");
//         },5000);
//     })

// async function getUser() 
// {
//     return promise;
// }
// console.log("before");
// console.log(getUser());
// console.log("after");

// let promise = new Promise((resolve, reject) => {
//         setTimeout( () => {
//             resolve("user data");
//         },5000);
//     })

//     let promise1 = new Promise((resolve, reject) => {
//         setTimeout( () => {
//             resolve("user data");
//         },2000);
//     })

// function getUser() 
// {
//     return promise;
// }
// // console.log("before");
// // console.log("after");
// promise.then((data) => console.log(data)).catch((error) => console.log(error))
// promise1.then((data) => console.log(data)).catch((err) => console.log(error))

