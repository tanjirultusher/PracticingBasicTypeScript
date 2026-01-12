var userId;
userId = "101"; // valid
console.log("User ID as string: ".concat(userId));
userId = 101; // valid
console.log("User ID as number: ".concat(userId));
function displayUserInfo(id) {
    console.log("User Info - ID: ".concat(id));
}
displayUserInfo("202");
displayUserInfo(202);
