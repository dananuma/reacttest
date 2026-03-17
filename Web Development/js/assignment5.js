// Array to store all submissions
let users = [];

// Function to generate random ID like AS87GT06
function generateID() {

let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numbers = "0123456789";

let id = "";

for (let i = 0; i < 2; i++) {
id += letters[Math.floor(Math.random() * letters.length)];
}

for (let i = 0; i < 2; i++) {
id += numbers[Math.floor(Math.random() * numbers.length)];
}

for (let i = 0; i < 2; i++) {
id += letters[Math.floor(Math.random() * letters.length)];
}

for (let i = 0; i < 2; i++) {
id += numbers[Math.floor(Math.random() * numbers.length)];
}

return id;

}

document.getElementById("userForm").addEventListener("submit", function(event){

event.preventDefault();

let username = document.getElementById("username").value;
let age = document.getElementById("age").value;

let user = {
id: generateID(),
username: username,
age: age
};

users.push(user);

console.log(users);

document.getElementById("userForm").reset();

});