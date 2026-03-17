//================================== DATE = 18 - FEBRUARY - 2026 =====================================
//An object is a collection of key-value pairneed to store structured data

//======================================= Create object (using object literal) ====================================================
// const student = {
//   name: "Palvi",
//   age: 21,
//   course: "B.Tech",
//   isActive: true
// };

// console.log(student);

//Accessing object properties:
//method 1 : Dot notation
// console.log(student.name);               //Palvi

//method 2: Bracket notation 
//console.log(student["name"]);             //Palvi


//============================================ Modify object =============================================
// const student = {
//   name: "palvi",
//   age:20 ,
//   branch: "CSE"
// };
// student.age = 21;
// student.name = "Palvi Saini";
// console.log(student);

//============================================= using constructor  =======================================
// const student = new Object();
// student.name="Palvi";
// student.branch="CSE";
// console.log(student);


//=============================================== Object.create() =======================================
// const baseConfig = { browser: "chrome" };
// const runConfig = Object.create(baseConfig);
// runConfig.headless = true;
// console.log("Prototype Property:", runConfig.browser);
// console.log("Own Property:", runConfig.headless);


//======================================= Convert Object to JSON using JSON.stringify ==================
// const student = {
//   name:"Palvi",
//   age:20,
//   branch:"CSE"
// };
// const jsondata = JSON.stringify(student);
// console.log(jsondata);


//====================================== Convert JSON to object using JSON.parse ========================
// const jsonString = '{"name":"Palvi", "course":"BTech" }';
// const obj = JSON.parse(jsonString);
// console.log(obj);

//======================================= simulated api response handling =============================
// const fakeApiResponse = '{"status": 200, "data": {"token": "xyz123"}}';
// const responseObj = JSON.parse(fakeApiResponse);
// console.log("token from response: ", responseObj.data.token);
// console.log(typeof fakeApiResponse);


//========================================== DESTRUCTURING ============================================
//extract value from arrays or objects into variables easily 


//Method 1:  Object destructuring --------------------------------------------
// const tester = {name:"Riya", role:"QA", city:"Delhi"};
// const {name,role,city} = tester;
// console.log("testers:", name ,city);

//Method 2:  Array destructuring ------------------------
// const student = ["Palvi", "abc", "xyz"]
// const [a,b,c] = student;
// console.log(a,c);

//Method 3:  default value + renaming -------------------------------------
// tester = {name:"Palvi", role:"QA"};
// const {city="Delhi", role:Job} = tester;
// console.log("City: ", city);
// console.log("renamed role: ", Job);


//=========================================== Spread operator =============================
// function sum(a,b)
// {
//   sum=a+b;
//   return sum;
// }
// arr=[1,2]
// console.log(sum(...arr));                   //... (3 dots) represents spread 

//================================================ Merge object =======================================
// const defaultValue = {name : "palvi"};
// const newVAlue = {batch: "CSE"};
// const mergedValue ={...defaultValue, ...newVAlue};
// console.log(mergedValue);


//===========================================  Default parameter =======================================
// function launchBrowser(browser="chrome") {
//     console.log("Launching: ", browser);
// }
// launchBrowser();
// launchBrowser("firefox");


//=============================================  Basic promise using async ================================
//async returning a promise
// function asyncTask() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Task completed");
//     }, 1000);
//   });
// }

// async function runTask() {
//   const result = await asyncTask();
//   console.log(result);
// }

// runTask();


//============================================ asyncTask returning an object ============================
// function asyncTask() {
//   return new Promise(resolve => {
//     resolve({
//       status: "success",
//       data: {
//         name: "Palvi",
//         role: "Tester"
//       }
//     });
//   });
// }

// async function runTask() {
//   const result = await asyncTask();
//   console.log(result.data.name);
// }

// runTask();


//======================================= class example (pos style) =========================================
//constructor(url) {
//     this.url = url;
//   }

//   open() {
//     console.log(`Opening ${this.url}`);
//   }
// }


//================================================= Object.keys() =======================================
// const student = {
//   name: "Palvi",
//   age: 21,
//   course: "B.Tech"
// };

// console.log(Object.keys(student));



//Example : check if property exists
// const student = {
//   name: "Palvi",
//   age: 21,
//   course: "B.Tech"
// };

// const keys = Object.keys(student);
// console.log(keys);

// if (keys.includes("age")) {
//   console.log("age field present");
// }



//================================================ Object.values() ===========================================
// const student = {
//   name: "Palvi",
//   age: 20,
//   course: "B.Tech"
// };

// console.log(Object.values(student));


//---------------loop through values ----------------------
// Object.values(student).forEach(value => {
//   console.log(value);
// });


//============================================= Object.entries() ====================================
//Returns an array of key-value pairs
// const student = {
//   name: "Palvi",
//   age: 21,
//   course: "B.Tech"
// };

// console.log(Object.entries(student));


//============================================= Object.freeze() ============================================
//Prevents adding, deleting, or modifying properties
// const user = {
//   name: "Palvi",
//   age: 21
// };

// Object.freeze(user);

// user.age = 22;       
// user.city = "Delhi";
// delete user.name;   

// console.log(user);


//============================================ Object.seal() ==========================================
//Prevents adding or deleting properties but Allows modifying existing properties
// const user = {
//   name: "Palvi",
//   age: 21
// };

// Object.seal(user);

// user.age = 22;       
// user.city = "Delhi";
// delete user.name;    

// console.log(user);


//=========================================== Javascript copy behavior ==================================
// ----------------------------------------- reference vs copy -------------------------------------
//copy 
// let a = 10;
// let b = a;   // copy

// b = 20;

// console.log(a); // 10
// console.log(b); // 20


//reference
// let obj1 = { name: "Palvi" };
// let obj2 = obj1;   // reference

// obj2.name = "Saini";

// console.log(obj1.name); // "Saini"
// console.log(obj2.name); // "Saini"


//----------------------------------------------- Shallow copy  ---------------------------------
//with spread operator 
// const student1 = {
//   name: "Palvi",
//   age: 21,
//   address: {
//     city: "Delhi",
//     pincode: 110001
//   }
// };

// const student2 = { ...student1 }; // shallow copy

// student2.name = "Saini";
// student2.address.city = "Mumbai";

// console.log(student1.name);          
// console.log(student1.address.city);  


//shallow copy using Object.assign()
// const copy = Object.assign({}, student1);


//shallow copy with arrays
// const arr1 = [1, 2, [3, 4]];
// const arr2 = [...arr1];

// arr2[0] = 100;
// arr2[2].push(5);

// console.log(arr1); // [1, 2, [3, 4, 5]] 


//---------------------------------------------- deep copy -------------------------------------------
// //A deep copy creates a completely independent copy of an object, including all nested objects/arrays.
// //Method 1 : structuredClone()
// const student1 = {
//   name: "Palvi",
//   address: {
//     city: "Delhi"
//   }
// };

// const student2 = structuredClone(student1);

// student2.address.city = "Mumbai";

// console.log(student1.address.city);                        //Delhi


//Method 2 : JSON.parse()
// const student2 = JSON.parse(JSON.stringify(student1));


// Important Method 3 : Manual recursive function 
// const student1 = {
//   name: "Palvi",
//   address: {
//     city: "Delhi"
//   }
// };

// function deepCopy(obj) {
//   if (obj === null || typeof obj !== "object") {
//     return obj;
//   }

//   const copy = Array.isArray(obj) ? [] : {};

//   for (let key in obj) {
//     copy[key] = deepCopy(obj[key]);
//   }

//   return copy;
// }

// const student2 = deepCopy(student1);

// student2.address.city = "Mumbai";

// console.log(student1.address.city); // Delhi
// console.log(student2.address.city); // Mumbai





//================================== DATE = 19 - FEBRUARY - 2026 ===================================

//-------------------1). create a student and print all properties dynamically.
// const student = {
//     name: "Palvi", 
//     age: 20 ,
//     branch: "CSE"
// };
// console.log("Student: ");
// for(let key in student) {
//     console.log(key, ":", student[key]);
// }


//-----------------2). Add a property dynamically and display updated object. 
// const student = {
//     name:"Palvi",
//     age: 20,
//     branch:"CSE"
// };
// student.city = "Delhi";
// for(let key in student) {
//     console.log(key, ":", student[key]);
// }


//------------------3). Delete a property and verify removal.
// const student = {
//     name:"Palvi",
//     age: 20,
//     branch:"CSE"
// };
// delete student.age;
// console.log("after deletion: ", student);


//---------------4). Count number of keys in an object.
// const student = {
//     name:"Palvi",
//     age:20,
//     branch:"CSE"
// };
// console.log("Count of keys:", Object.keys(student).length);


//----------------5). Check if given key exists in an object.
// const student = {
//     name: "Palvi",
//     age:20,
//     branch:"CSE"
// };
// console.log("does branch exists ?", "branch" in student);


//------------------6). Clone an object using spread operator.
// const student = {
//     name: "Palvi",
//     age:20,
//     branch:"CSE"
// };

// const student1 = {...student};
// console.log(student1);


//-----------------7). clone an object using Object.assign() 
// const student = {
//     name: "Palvi",
//     age:20,
//     branch:"CSE"
// };
// const student1 = Object.assign({}, student);
// console.log(student1);


//------------------8). Demonstrate reference vs copy behavior
// reference behavior
// let obj1 = { name: "Palvi" };
// let obj2 = obj1;   // reference
// obj2.name = "Saini";
// console.log(obj1.name);                              // "Saini"
// console.log(obj2.name);                              // "Saini"


//copy behavior
// let a = 10;
// let b = a;   // copy
// b = 20;
// console.log(a);                                     // 10
// console.log(b);                                     // 20


//---------------------9). Create shallow copy and modify nested values.
// let nestedObj = {
//     name:"Palvi Saini",
//     marks:{math:90, grade: 'A'}
// };

// let shallowCopy = {...nestedObj};
// shallowCopy.name = "Saini";
// shallowCopy.marks.math = 100;
// console.log("original: ", nestedObj);
// console.log("shallow copy: ", shallowCopy);


//------------------10). Create a deep copy and prove original unchanged
// let nestedObj = {
//     name:"Palvi Saini",
//     marks:{math:90, grade:'A'}
// };

// let deepCopy = JSON.parse(JSON.stringify(nestedObj));
// deepCopy.name = "saini";
// deepCopy.marks.math= 100;
// console.log("deep copy:");
// console.log("original: ", nestedObj);
// console.log("deep copy: ", deepCopy);


//------------11). Print all the keys using Object.keys()
// const student = {
//     name:"Palvi",
//     age:20,
//     branch:"CSE"
// };
// console.log("keys: ", Object.keys(student));


//-------------12). Print all the values using Object.values()
// const student = {
//     name:"Palvi",
//     age:20,
//     branch:"CSE"
// };
// console.log("values:", Object.values(student));


//-------------13). Print key-value pairs using Object.entries() 
// const student = {
//     name:"Palvi",
//     age:20,
//     branch:"CSE"
// };
// console.log("entries: ", Object.entries(student));


//------------14).Convert object into arrays of keys. 
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// let keysArray= Object.keys(student);
// console.log("keys array:", keysArray);


//-----------15). Convert entries back to object
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// let objFromEntries= Object.fromEntries(Object.entries(student));
// console.log("object from entries:", objFromEntries);


//-----------16). Merge two objects with overlapping keys.
// let obj1 = {a:1, b:2};
// let obj2 = {b:3, c:4};
// let merged = {...obj1, ...obj2};
// console.log("merged:", merged);


//-----------17). Reverse merge order.
// let obj1 = {a:1, b:2};
// let obj2 = {b:3, c:4};
// let reverseMerge = {...obj2, ...obj1};
// console.log("reverse merge:", reverseMerge);


//------------18). Override specific properties while merging
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// let override = {...student, name:"Saini"};
// console.log("override name:", override);


//------------19). Freeze object and test modification
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// Object.freeze(student);
// student.age=30;
// console.log("After freeze:", student.age);


//--------------20). Seal object and test property addition
// let sealedObj= {x:10};
// Object.seal(sealedObj);
// delete sealedObj.x;
// console.log("sealed object:", sealedObj);


//---------------21). Extract properties using destructuring 
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };

// let {name, course} = student;
// console.log("destructured:", name, course);


//---------------22). use default values in destructuring
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// let {gender="female"} = student;
// console.log("Default value:", gender);


//--------------23). Rename variables during destructuring
// let student = {
//     name: "Palvi",
//     age:20,
//     course:"CSE",
//     marks:85
// };
// let {name:studentName} = student;
// console.log("renamed:", studentName);


//--------------24). Destructure nested object
// let employee = {
//     id:1,
//     address:{city:"noida", state:"UP"}
// };
// let {address:{city}} = employee;
// console.log("nested city:", city);


//---------------25). Extract array inside object
// let objArr = {skills: ["JS", "React", "Node"]};
// let {skills} = objArr;
// console.log("Skills:", skills);


//-------------26). Swap values using destructuring
