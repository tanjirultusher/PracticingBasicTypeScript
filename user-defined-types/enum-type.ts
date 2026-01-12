//Enum: no duplicate values allowed. 
//Helps to define a set of named constants. 


//numeric enum 

enum Direction1 {
    Up = 5,
    Down = 9,
    Left,
    Right
}   

console.log("Numeric Enum Direction1:");
console.log(Direction1);
// console.log("Direction1 Up:", Direction1.Up);
// console.log("Direction1 Down:", Direction1.Down);
// console.log("Direction1 Left:", Direction1.Left);
// console.log("Direction1 Right:", Direction1.Right); 


//string enum
enum Direction2 {
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}
console.log("String Enum Direction2:");
console.log(Direction2);
console.log("Direction2 Up:", Direction2.Up);



//heterogeneous enum
enum Direction3 {
    Up = 1, 
    Down = "DOWN",
    Left = 2,
    Right = "RIGHT"
}
console.log("Heterogeneous Enum Direction3:");
console.log(Direction3);
console.log("Direction3 Down:", Direction3.Down);