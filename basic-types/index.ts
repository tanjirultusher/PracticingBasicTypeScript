//built in types: number, string, boolean, void, null, undefined
let userId : number = 101;
let firstName: string = "Tanjirul Alam";
let lastName: string = "Tusher";
let userName: string = firstName.concat(" ", lastName); // concatenate first and last name
let isLoggedIn: boolean = true;

console.log(`User ID: ${userId}`);
console.log(`User Name: ${firstName}`);
console.log(`Last Name: ${lastName}`);
console.log(`User Name: ${userName}`);
console.log(`Is Logged In: ${isLoggedIn}`);

console.log(userName.split(" "));
console.log(userName.toUpperCase());
console.log(userName.length);
console.log(userName.replace("Tusher", "Tusar"));
console.log(userName);

function display():void {
    console.log("This is a display function with void return type.");
}
display();