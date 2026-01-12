//Enum: no duplicate values allowed. 
//Helps to define a set of named constants. 
//numeric enum 
var Direction1;
(function (Direction1) {
    Direction1[Direction1["Up"] = 5] = "Up";
    Direction1[Direction1["Down"] = 9] = "Down";
    Direction1[Direction1["Left"] = 10] = "Left";
    Direction1[Direction1["Right"] = 11] = "Right";
})(Direction1 || (Direction1 = {}));
console.log("Numeric Enum Direction1:");
console.log(Direction1);
// console.log("Direction1 Up:", Direction1.Up);
// console.log("Direction1 Down:", Direction1.Down);
// console.log("Direction1 Left:", Direction1.Left);
// console.log("Direction1 Right:", Direction1.Right); 
//string enum
var Direction2;
(function (Direction2) {
    Direction2["Up"] = "UP";
    Direction2["Down"] = "DOWN";
    Direction2["Left"] = "LEFT";
    Direction2["Right"] = "RIGHT";
})(Direction2 || (Direction2 = {}));
console.log("String Enum Direction2:");
console.log(Direction2);
console.log("Direction2 Up:", Direction2.Up);
//heterogeneous enum
var Direction3;
(function (Direction3) {
    Direction3[Direction3["Up"] = 1] = "Up";
    Direction3["Down"] = "DOWN";
    Direction3[Direction3["Left"] = 2] = "Left";
    Direction3["Right"] = "RIGHT";
})(Direction3 || (Direction3 = {}));
console.log("Heterogeneous Enum Direction3:");
console.log(Direction3);
console.log("Direction3 Down:", Direction3.Down);
