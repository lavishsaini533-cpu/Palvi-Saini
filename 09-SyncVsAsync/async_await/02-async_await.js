// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("User data");
//         }, 1000);
//     });
// }

// async function main() {
//     console.log("before");
//     let data = await getUser();
//     console.log(data);
//     console.log("after");
// }

// main();


//Example 2 :
 function getUser() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(false) {
                resolve("User data");
            }
            else {
                reject(new Error("Network request failed"));
            }
        },1000);

    });
 }

 async function main() {
    console.log("Before");
    try{
        let data = await getUser();
        console.log(data);
    }
    catch(error) 
    {
        console.log(error)
    }
    console.log("After");
 }
 main();