//--------------------------------------BASIC ARRAY + CORE METHODS --------------------------------------

// const nums = [1,2,3,4,5];
// console.log("\n original:", nums);

//map() --> creates a new array by transforming each
// const nums = [1,2,3,4,5];
// const doubled = nums.map(n=> n*2);
// console.log("map doupled:", doubled);

//filter() --> returns elements matching condition
// const nums = [1,2,3,4,5];
// const odd = nums.filter( n => n%2 !== 0);
// console.log("filtered odd numbers: ", odd);

//reduce() --> combines array into single value
// const nums = [1,2,3,4,5];
// const sum = nums.reduce((acc,n) => acc+n , 0);
// console.log("reduced:", sum);

//find()  --> returns first matching element
// const nums = [1,2,5,4,8,9,0];
// const found = nums.find(n => n>5);
// console.log("find:", found);

//some() --> check if ANY match condition, gives output as a boolean value
// const nums = [2,6,3,9,1,0];
// const some= nums.some(n => n>4);
// console.log("Some>4:", some);

//every()  --> check if ALL match condition, gives output as a boolean value
// const nums = [2,6,3,9,5,10];
// const every= nums.every(n => n>1);
// console.log("every>1:", every);

//flat() --> flatten nested array
// const nested = [1, [2,3], [4,[5]]];
// console.log("flat:", nested.flat().flat());

//sorted() --> sort values, take values of array as string.
//ascending order
// const unsorted = [10,5,8];
// unsorted.sort((a,b) => a-b);
// console.log("sorted:", unsorted);

//decending order
// const unsorted = [10,5,8];
// unsorted.sort((a,b) => b-a);
// console.log("sorted:", unsorted);

//---------------------------Array destructuring---------------
// const arr= [10,20,30];
// const [a,b,c] = arr;
// console.log(a,b,c);

//default value
// const [x=1,y=2,z=3] = [100, 101];
// console.log("default:", x,y,z);

//skipping
// const [,second,third]= [1,3,5];
// console.log("skip:", second, third);

//swap
// let p=5, q=7;
// [p,q] = [q,p];
// console.log("swap:", p,q);


//---------------------------------------spread operator -----------------------

//copy
// nums= [1,3,5,74,7];
// const copy = [...nums];
// console.log("copy:", copy);

//push
// nums= [1,3,5,74,7];
// const copy = [...nums];
// copy.push(20);
// console.log("original:", nums);
// console.log("copy:", copy);

//it is different for objects
// const arr1= [{name:"riya"}, {name:"rahul"}];
// const arr2 = [...arr1];
// console.log(arr2);

//merged
// const arr1 = [87,33,86,21];
// const arr2 = [1,2,3,5];
// const merged = [...arr1, ...arr2];
// console.log("merged: ", merged);

//update immutably
// nums = [87,3,6,96];
// const updated = [...nums, 84];
// console.log("original:", nums);
// console.log("Updated:", updated);



//--------------------------------------------rest operator---------------------------------------
// function total(...values) {
//     return values.reduce((a,b) => a+b, 0);
// }
// console.log("rest sum:", total(1,2,3,4));



//-----------------------array creation method
// console.log("Array.of: ", Array.of(1,2,3));

// console.log("Array.from string:", Array.from("QA"));

// console.log("new array length:", new Array(5));
                                    
                                //OR

// const prompt = require("prompt-sync")();
// const str = prompt("enter a string:");
// console.log(Array.from(str));


//fill()
// arr= new Array(3).fill(2);
// console.log(arr);

//use map()
// arr = new Array(3).fill(null).map((_,i) => i+5);
// console.log(arr);

//sequence generation
// let arr = Array.from({length: 10}, (_, i) => i + 1);
// console.log(arr);


//reverse
// const nums = [87,3,2,8];
// const reversed = [...nums.reverse()];
// console.log("reversee:", reversed);


//max
// const nums = [8,98,23,48];
// const max = Math.max(...nums);
// console.log("Max:", max);

//min
// const nums = [8,98,23,48];
// const min = Math.min(...nums);
// console.log("Min:", min);


//freq 
// const freq = {};
// dup = [3,2,5,5,7,9,9];
// dup.forEach(v => {
//     freq[v] = (freq[v] ||0) +1 ;
// });
// console.log("Frequency:", freq);


//-----------------------1). find the second largest number in an array
// let arr = [10, 5, 8, 20, 15];

// let largest = -Infinity;
// let secondLargest = -Infinity;

// for (let num of arr) {
//     if (num > largest) {
//         secondLargest = largest;
//         largest = num;
//     } else if (num > secondLargest && num !== largest) {
//         secondLargest = num;
//     }
// }

// console.log("Second Largest:", secondLargest);


//second largest using sorting 
// arr = [78,97,45];
// arr.sort((a,b) => a-b);
// console.log("second largest:", arr[1]);

//--------------------2). Remove duplicate elements from an array (without using set).
// let arr = [7,9,9,5,7,3];
// let newArr = [];

// for (let i = 0; i < arr.length; i++) {
//     if (newArr.indexOf(arr[i]) === -1) {
//         newArr.push(arr[i]);
//     }
// }
// console.log(newArr);


//-------------------3). Count frequency of each element in an array.
// const freq = {};
// dup = [3,2,5,5,7,9,9];
// dup.forEach(v => {
//     freq[v] = (freq[v] ||0) +1 ;
// });
// console.log("Frequency:", freq);

//--------------------4). Pairs whose sum is equal to target
// let arr = [1,2,3,4];
// let target = 5;

// for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//         if (arr[i] + arr[j] === target) {
//             console.log(arr[i], arr[j]);
//         }
//     }
// }

//---------------------5). rotate array right by k.
// let arr = [2,8,5,9,3];
// arr1 = [];
// k=2;
// for(let i = k ; i<arr.length ; i++)
// {
//     arr1.push(arr[i]);
// }
// for(let i =0 ; i<k ; i++)
// {
//     arr1.push(arr[i]);
// }
// console.log(arr1);


//-----------------6). Reverse array without using reverse().
// let arr = [1,2,3,4];
// let reversed = [];
// for(let i = arr.length-1 ; i>=0 ; i--)
// {
//     reversed.push(arr[i]);
// }
// console.log(reversed);


//-------------------7). Check if two arrays are equal ( value-based comparison).
// let a = [1,2,3];
// let b = [1,2,3];
// let isEqual = a.length === b.length && a.every((v,i) => v === b[i]);
// console.log(isEqual);
 

//-------------------8). Find missing number from a sorted sequence.
// let arr = [10,11,12,13,16];
// for( let i =0 ; i < arr.length - 1 ; i++){
//     if(arr[i+1] - arr[i] !== 1){
//         console.log(arr[i]+1);
//         break;
//     }
// }


//------------------9). Merge two sorted arrays into one sorted array.
// let arr1 = [1,4,6];
// let arr2 = [2,3,7];
// let Merged = [...arr1, ...arr2].sort((x,y) => x-y);
// console.log(Merged);


//------------------10). Find the longest word in an array of strings.
// let arr = ["My", "name", "is", "Palvi saini"];
// let longest = arr.reduce((a,b) => a.length > b.length ? a:b);
// console.log(longest);
   

//-------------------11). Convert array of numbers to their square using map.
// let arr = [2,3,4,5,6];
// let square = arr.map(n => n*n);
// console.log(square);


//--------------------12). Filter out even numbers from array.
// let arr = [1,2,3,4,5,6,7,8,9];
// let even = arr.filter(n => n%2 == 0);
// console.log(even);


//-------------------13). Find sum of array using reduce().
// let arr = [1,2,3,4,5];
// let sum = arr.reduce((a,b) => (a+b),0);
// console.log(sum);


//-------------------14). Group numbers into even or odd using reduce.
// let arr = [1,2,3,4,5,6,7,8,9];
// let result = arr.reduce((acc,n) => { 
//     n %2 == 0 ? acc.even.push(n) : acc.odd.push(n);
//     return acc; 
// }, { even:[], odd:[]});
// console.log(result);


//-------------------15). Convert array of names to uppercase.
// let arr = ["palvi", "saini"];
// let upperCase = arr.map(n => n.toUpperCase());
// console.log(upperCase);


//-------------------16). Convert an object from array : ["a", "b", "c"] => {0:"a", 1:"b", 2:"c"}
// let arr = ["a", "b", "c"];
// let obj = {};
// arr.forEach((v,i) => obj[i] = v);
// console.log(obj);


//--------------------17). Sort array in decending order.
// let arr = [3,6,8,1,9];
// let decending = arr.sort((a,b) => b-a);
// console.log(decending);


//-------------------18). Sort array of object by age.
// let people = [ { name: "Palvi" , age:20 }, { name: "Harpreet", age:22}, {name:"lavi", age:9}];
// let result = people.sort((a,b) => a.age - b.age);
// console.log(result);


//--------------19). Find first element > 50.
// let nums = [10,23,5,6,4,98,76,38,56];
// let arr1= nums.find(n => n> 50);
// console.log(arr1);


//--------------20). Find index of first negative number
// let nums = [-2, 3,6,4,9,-1];
// let index = nums.indexOf(n => n<0);
// console.log(index);


//-----------------21).  Binary search implementation ( without using include).


//-----------------22). Flatten a nested array (1 level).
// let arr = [1,[2,3],[4,5]];
// let flatten = arr.flat();
// console.log(flatten);


//------------------23). flatten deeply nested array.
// let arr = [1, [2, [3, [4, [5]]]]];
// let flatten = arr.flat(Infinity);
// console.log(flatten);


//----------------24). Convert array into comma-separated string .
// let arr = ["palvi", "saini", "20"];
// let result = arr.join(",");
// console.log(result);


