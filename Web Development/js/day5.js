// Loops

 // for
 // initialization
 //

 for(let i = 0; i < 5; i++){
    console.log(i);
    
 }



 for(let j = 10; j > 0; j--){
    console.log(j);
 }
  
 //While

 let n = 0
 while(n <= 5){
    console.log(n);
    n++
 }

 // forEach

 const numbers = [12, 34, 89, 97, 120]

 numbers.forEach((num, index,arr)=>{
    console.log(num, index, arr);
 })

 const fruits = ["apple", "mango", "orange"]
 console.log(fruits);


  for(let m = 0; m < fruits.length; m++){
    console.log(fruits[m]);
  }

  // 
  for (let m = 0; m < fruits.length; m++){
    console.log(fruits[m] +`s`);
    
  }