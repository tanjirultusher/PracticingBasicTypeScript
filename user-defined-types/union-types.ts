//Union Types: variable can hold more than one type of value.

let UserId: string | number;

UserId = "101"; // valid
console.log(`User ID as string: ${UserId}`);
UserId = 101; // valid
console.log(`User ID as number: ${UserId}`);

function displayUserInfo(id: string | number) {
    console.log(`User Info - ID: ${id}`);
}
displayUserInfo("202");
displayUserInfo(202);