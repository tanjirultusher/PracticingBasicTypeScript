//built in types: number, string, boolean, void, null, undefined
var userId = 101;
var firstName = "Tanjirul Alam";
var lastName = "Tusher";
var userName = firstName.concat(" ", lastName); // concatenate first and last name
var isLoggedIn = true;
console.log("User ID: ".concat(userId));
console.log("User Name: ".concat(firstName));
console.log("Last Name: ".concat(lastName));
console.log("User Name: ".concat(userName));
console.log("Is Logged In: ".concat(isLoggedIn));
console.log(userName.split(" "));
console.log(userName.toUpperCase());
console.log(userName.length);
console.log(userName.replace("Tusher", "Tusar"));
console.log(userName);
function display() {
    console.log("This is a display function with void return type.");
}
display();
