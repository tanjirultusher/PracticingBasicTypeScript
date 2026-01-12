//Tuple Type: allows to express an array with fixed number of elements
// where each element can have a different type.
//mixed data types

let userTuple: [number, string]; 
// tuple type with two elements: first is number, second is string

userTuple = [1, "Tanjirul"];
console.log("User Tuple:", userTuple);

userTuple.push(2, "Tusher"); // valid
console.log("Updated User Tuple:", userTuple);

// accessing tuple elements
console.log("First Element (ID):", userTuple[0]);
console.log("Second Element (Name):", userTuple[1]);