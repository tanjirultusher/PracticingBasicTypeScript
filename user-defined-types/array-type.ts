//Array Type: used to store multiple values of the same type in a single variable.

let userNames: string[]; // array of strings
userNames = ["Tanjirul", "Tusher", "Sabbir"];
console.log("User Names:", userNames);  

console.log("First User Name:", userNames[0]);

let multiTypeArray: (string | number | boolean)[]; // array of multiple types
multiTypeArray = ["Tanjirul", 25, true, "Tusher", 30, false];
console.log("Multi Type Array:", multiTypeArray);