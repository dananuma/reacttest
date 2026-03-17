// ARRAYS

const numbers = [1,2,3,4,5]

console.log(numbers);

let fruits = ("mangoes", "apples", "melons")
console.log(fruits [1]);

let words = [12, "hello" , { brand:"toyota", colour:" black"}, null]
 

console.log(words[2].brand);  

// OBJECTS

const car = {
    brand: "kia",
    color: "red"
}

console.log(car.color);

//FUNCTION

function sum () {
    // code to run when fxn is called
    console.log(2+2);
    
}

sum( )

//callback/arrow

const add = ()=>{
    //code  to run when fxn is called 
    return 3 + 8
}

console.log(add());

//alert(add( ))

//parameters and arguements

function greet(username) {
    console.log(`Hello, ${username}`);
    
}
greet("Alice")
 



const x = prompt ("Enter number 1")
const y = prompt("Enter number 2")

const a = number(x)
const b = number(y)
console.log(x,y);
console.log(a,b);

const SumOfNumbers=(num1,num2)=>{
    return num1 + num2
}
console.log(SumOfNumbers(a,b));

