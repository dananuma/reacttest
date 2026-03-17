     let userNumber = prompt("Enter a number:");

function checkEvenOrOdd(number) {
    if (number % 2 === 0) {
        return number + " is an even number";
    } else {
        return number + " is an odd number";
    }
}



const fruits = ["Apple", "Mango", "Orange", "Melon"];
console.log(fruits[2]);

if (false)
{
    console.log("Hello");
} else {
    console.log("Hi");
    
} 

//A-70-100
//A-70-100
//A-70-100
//A-70-100
//A-70-100
//A-70-100

function gradeCheck (score){
    if ((score >=70) && (score <= 100)){
        return "A"
    } else  if ((score >=60) && (score <= 69)){
        return "B"
}
else  if ((score >=50) && (score <= 59)){
        return "C"
}
else  if ((score >=45) && (score <= 49)){
        return "D"
}
else  if ((score >=40) && (score <= 44)){
        return "E"
}
else  if ((score >=0) && (score <= 39)){
        return "F"
}
else  {
        return "Invalid"
}}
console.log(gradeCheck(-59));

switch (5) {
    case 1:
    console.log("Red");
    break;
    case 5:
    console.log("Blue");
    break;
    case 6:
    console.log("Green");
    break;
    
    default:
        console.log("Default");
        break;
}
//  let = rootNumber (){
//     10**2
//  }
 
 console.log(rootNumber =10**2);
 
function findCubeRoot (num) {return num ** (1/3)};

console.log(findCubeRoot(1000))
