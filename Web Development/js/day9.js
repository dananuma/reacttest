// Desyructuring

const user = {
      name: "Samuel Peters",
   age: 34,
   height: "6ft",
  skinColor: "dark",

}

console.log(user);

const {height:h} = user
console.log(h);

const fruits = Array("mango", "apple", "orange")
console.log(fruits);
const[_, g] = fruits
console.log(g);

// Display the text toyota 

const words = [12,"Hello" ,  {brand:"Toyota", color : "black"},null]
console.log(c );
const{brand:answer} = c
console.log(amswer);


const sum = ([a,b]) =>{
    
console.log(a + b);
}

const user1 = {name: "Mary", age: 65}

const greet = ({name})=> {
    console.log("Hello", name);
    
}
greet(user1)
