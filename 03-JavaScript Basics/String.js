//==================================== DATE = 13 - FEBRUARY - 2026 =====================================

//With the help of example show strings are immutable ----------------------
// let str = "palvi"; 
// str.concat("saini");
// console.log(str);


//strings are iterable and indexed
// str.toUpperCase()

//--searching
//str.includes()
//str.indexof()
//str.startsWith()
//str.endsWith()

//--extracting
//str.slice()
//str.substring()

//--replace
//str.replace()

//--splitting
//str.split("")

//--trimming
//str.trim()

//--concatenation
//str.concat()

//--modern way of concatenation
//`${a}${b}`

//use cases:
//API vaerification
//Dynamic logs
//Data parsing






//==================================== DATE = 17 - FEBRUARY - 2026 ==========================================

//---------------1). Write a program to count the number of characters in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string : ");
// console.log(a.length);


//----------------2). WAP to reverse a string without using built-in reverse functions
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let reversed = "";
// for (let i = a.length - 1; i >= 0; i--) {
//   reversed = reversed + a[i];
// }
// console.log(reversed);


//----------------3). WAP to check whether a string is a palindrom .
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let reversed = "";
// for (let i = a.length - 1; i >= 0; i--) {
//   reversed += a[i];
// }
// if (a === reversed) {
//   console.log("Palindrome");
// } else {
//   console.log("Not a Palindrome");
// }


//------------4). WAP to count vowels and consonants in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let vowels=0, consonants=0;

// for(let ch of a.toLowerCase())
// {
// if("aeiou".includes(ch)) {
//     vowels++ ;
// }
// else if (ch >= 'a' && ch <= 'z') {
//     consonants++;
// }
// }
// console.log("vowels: ", vowels);
// console.log("consonants: ", consonants);



//----------------5). WAP to convert all characters of a string to uppercase and lowercase.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// console.log("lowercase: ", a.toLowerCase());
// console.log("uppercase: ", a.toUpperCase());


//----------------6). WAP to count the occurence of a specific character in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("Enter string: ");
// let Character = prompt("Enter a character: ");
// let count = 0;

// for (let ch of a) {
//     if (ch === Character) {
//         count++;
//     }
// }

// console.log(`The occurrence of '${Character}' is: ${count}`);


//---------------7). WAP to find duplicate characters in a string
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let duplicate = " ";
// for ( let i=0 ; i < a.length ; i++ )  {
//     if(a.indexOf(a[i]) != a.lastIndexOf(a[i]) && !duplicate.includes(a[i])){
//         duplicate += a[i] + " ";
//     }
// }
// console.log("duplicate characters: ", duplicate);


//----------------8). WAP to remove duplicate characters from a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let removeDuplicates = "" ;
// for ( let ch of a) {
//     if(!removeDuplicates.includes(ch)) {
//         removeDuplicates += ch ;
//     }
// }
// console.log("after removing duplicates: ", removeDuplicates);


//-----------------9). WAP to replace all spaces in a string with hyphens.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let replaceSpaces = a.split(" ").join("-");
// console.log("after replacing spaces: ", replaceSpaces);


//-----------------10). WAP to find longest word in a sentence.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let words = a.split(" ");
// let longest = "";
// for(let word of words) {
//     if(word.length > longest.length) {
//         longest = word ;
//     }
// }
// console.log("the longest word is: ", longest);


//-------------------11). WAP to extract the username from email address
// const prompt = require("prompt-sync")();
// let a = prompt("enter email: ");
// let username = a.split("@")[0];
// console.log("The username is: ", username);


//------------------12). WAP to check whether two strings are anagrams.
// const prompt = require("prompt-sync")();
// let String1 = prompt("enter string 1: ");
// let String2 = prompt("enter string 2: ");
// let s1 = String1.split("").sort().join("");
// let s2 = String2.split("").sort().join("");
// if(s1 === s2) {
//     console.log("two strings are anagrams");
// }
// else {
//     console.log("two strings are not anagrams");
// }


//-----------13). WAP to count how many words exist in a sentence.
// const prompt = require("prompt-sync")();
// let a = prompt("enter a sentence: ");
// let count =  a.trim().split("").length;
// console.log("the word count is: ", count);


//------------14). WAP to print the frequency of each character in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let frequency = {};
// for(let ch of a) {
//     frequency[ch] = (frequency[ch] || 0) + 1;
// }
// console.log("the frequency of each character is : ", frequency);


//------------15). WAP to capitalize first letter of each word in a sentence.
// const prompt = require("prompt-sync")();
// let a = prompt("enter a sentence: ");
// let words = a.split(" ");
// let result = "";

// for (let ch of words) {
//     result += ch[0].toUpperCase() + ch.slice(1) + " ";
// }
// console.log("after capitalizing first letter of each word: ", result.trim());


//-------------16). WAP to remove all vowels from a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let result = "";
// for(let ch of a) {
//     if(!"aeiou".includes(ch)){
//         result += ch;
//     }
// }
// console.log("after removing all vowels: ", result);


//--------------17). WAP to check whether a string contains only digits.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let isDigit = true;
// for(let ch of a ) {
//     if(ch<'0' || ch>'9'){
//         isDigit=false;
//         break;
//     }
// }
// console.log(isDigit ? "Only digits" : "Not only digits");


//---------------18). WAP to print characters that appears only once in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// for(let ch of a) {
//     if(a.indexOf(ch) === a.lastIndexOf(ch))
//     {
//         console.log("characters that appears only once: ", ch);
//     }
// }


//------------19). WAP to split a sentence into words and print them in reverse order.
// const prompt = require("prompt-sync")();
// let a = prompt("enter a sentence: ");
// let words = a.split("");
// for ( let i = words.length - 1  ; i >= 0 ; i--) {
//     console.log(words[i]);
// }


//-----------20). WAP to truncate a string after a given number of characters and append "..." .
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// let n = Number(prompt("enter number of characters: "));
// let result = a.slice(0,n) + "..." ;
// console.log("after truncate: ", result);

//------------21). WAP to compare two strings ignoring case sensitivity.
// const prompt = require("prompt-sync")();
// let string1 = prompt("enter string 1: ");
// let string2 = prompt("enter string 2: ");
// if(string1.toLowerCase()===string2.toLowerCase()) {
//     console.log("strings are equal");
// }
// else {
//     console.log("strings are not equal");
// }


//-----------22). WAP to insert a word at a specific position in a sentence.
// const prompt = require("prompt-sync")();
// let sentence = prompt("enter a sentence: ");
// let word = prompt("enter a word: ");
// let position = Number(prompt("enter position: "));
// let arr = sentence.split(" ");
// arr.splice(position, 0, word);
// console.log(arr.join(" "));



//-------------23). WAP to remove extra spaces from a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter a string: ");
// let result = a.split(" ").filter(w => w !== "").join(" ");
// console.log("after removing extra spaces: ", result);


//---------------24). WAP to find first non-repeating character in a string.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// for (let ch of a) {
//     if(a.indexOf(ch)===a.lastIndexOf(ch)) {
//         console.log("the first non-repeating character is: ", ch);
//         break;
//     }
// }


//------------25). WAP to check whether a string starts and ends with the same character.
// const prompt = require("prompt-sync")();
// let a = prompt("enter string: ");
// if(a[0]===a[a.length-1]) {
//     console.log("ends with same character");
// }
// else {
//     console.log("does not ends with same character");
// }