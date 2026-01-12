//Object Type: key:value pairs
// where key is string and value can be of any type.

let user1:{ id?: number; name: string }; 
//id is optional property. ? makes it optional

user1 = { name: "Tanjirul" };
console.log("User 1:", user1);

let user2: object; 
user2 = { id: 3, name: "Tanjirul Alam" };
console.log("User 2:", user2);

let user: object[];
user = [
    { id: 1, name: "Tanjirul" },
    { id: 2, name: "Tusher" }
];
console.log("Users Array:", user);

user.push(user2)
console.log("Users Array:", user);
