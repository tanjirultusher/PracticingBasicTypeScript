var user1; //id is optional property. ? makes it optional
user1 = { name: "Tanjirul" };
console.log("User 1:", user1);
var user2; // key:value pair types
user2 = { id: 3, name: "Tanjirul Alam" };
console.log("User 2:", user2);
var user;
user = [
    { id: 1, name: "Tanjirul" },
    { id: 2, name: "Tusher" }
];
console.log("Users Array:", user);
user.push(user2);
console.log("Users Array:", user);
