const prompt= require("prompt-sync")();
let P = Number(prompt("Enter value of P: "));
let R = Number(prompt("Enter value of R:"));
let T = Number(prompt("Enter value of T:"));

console.log("Simple interest is:", (P*R*T)/100);